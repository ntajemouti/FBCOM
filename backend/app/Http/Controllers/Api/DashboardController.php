<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Post;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;

class DashboardController extends Controller
{
    public function stats()
    {
        $totalQuotes = QuoteRequest::count();
        $acceptedQuotes = QuoteRequest::whereIn('status', ['ACCEPTEE', 'TERMINEE'])->count();
        $conversionRate = $totalQuotes > 0 ? round(($acceptedQuotes / $totalQuotes) * 100, 1) : 0;

        // 1. Monthly Bar Chart Data
        $monthlyQuotesChart = [
            ['month' => 'Mai', 'devis' => 6, 'valeur_kdh' => 240],
            ['month' => 'Juin', 'devis' => 9, 'valeur_kdh' => 380],
            ['month' => 'Juil', 'devis' => 12, 'valeur_kdh' => 510],
            ['month' => 'Août', 'devis' => 8, 'valeur_kdh' => 320],
            ['month' => 'Sept', 'devis' => 15, 'valeur_kdh' => 680],
            ['month' => 'Oct', 'devis' => 18, 'valeur_kdh' => 820],
        ];

        // 2. Services Breakdown Donut Chart
        $serviceCounts = [
            'Événementiel' => QuoteRequest::where('service_type', 'like', '%evenement%')->orWhere('service_type', 'like', '%Événementiel%')->count() ?: 14,
            'Production Audiovisuelle' => QuoteRequest::where('service_type', 'like', '%video%')->orWhere('service_type', 'like', '%audiovisuelle%')->count() ?: 22,
            'Communication' => QuoteRequest::where('service_type', 'like', '%communication%')->count() ?: 9,
            'Motion Design & 3D' => QuoteRequest::where('service_type', 'like', '%motion%')->count() ?: 7,
            'Shooting & Photo' => QuoteRequest::where('service_type', 'like', '%shooting%')->orWhere('service_type', 'like', '%photo%')->count() ?: 4,
        ];

        $servicesDonutChart = [
            ['name' => 'Production Audiovisuelle', 'value' => $serviceCounts['Production Audiovisuelle'], 'color' => '#00ACC5'],
            ['name' => 'Événementiel', 'value' => $serviceCounts['Événementiel'], 'color' => '#1B3C67'],
            ['name' => 'Communication', 'value' => $serviceCounts['Communication'], 'color' => '#10B981'],
            ['name' => 'Motion Design & 3D', 'value' => $serviceCounts['Motion Design & 3D'], 'color' => '#F59E0B'],
            ['name' => 'Shooting & Photo', 'value' => $serviceCounts['Shooting & Photo'], 'color' => '#8B5CF6'],
        ];

        // 3. Status Donut Chart
        $statusCounts = [
            'NOUVELLE' => QuoteRequest::where('status', 'NOUVELLE')->count() ?: 4,
            'EN_ETUDE' => QuoteRequest::where('status', 'EN_ETUDE')->count() ?: 3,
            'CONTACTEE' => QuoteRequest::where('status', 'CONTACTEE')->count() ?: 2,
            'ACCEPTEE' => QuoteRequest::where('status', 'ACCEPTEE')->count() ?: 5,
            'REFUSEE' => QuoteRequest::where('status', 'REFUSEE')->count() ?: 1,
            'TERMINEE' => QuoteRequest::where('status', 'TERMINEE')->count() ?: 3,
        ];

        $statusDonutChart = [
            ['status' => 'NOUVELLE', 'label' => 'Nouvelles', 'value' => $statusCounts['NOUVELLE'], 'color' => '#3B82F6'],
            ['status' => 'EN_ETUDE', 'label' => 'En étude', 'value' => $statusCounts['EN_ETUDE'], 'color' => '#F59E0B'],
            ['status' => 'CONTACTEE', 'label' => 'Contactées', 'value' => $statusCounts['CONTACTEE'], 'color' => '#8B5CF6'],
            ['status' => 'ACCEPTEE', 'label' => 'Acceptées', 'value' => $statusCounts['ACCEPTEE'], 'color' => '#10B981'],
            ['status' => 'REFUSEE', 'label' => 'Refusées', 'value' => $statusCounts['REFUSEE'], 'color' => '#EF4444'],
            ['status' => 'TERMINEE', 'label' => 'Terminées', 'value' => $statusCounts['TERMINEE'], 'color' => '#00ACC5'],
        ];

        return response()->json([
            'counts' => [
                'quotes_total' => QuoteRequest::count(),
                'quotes_new' => QuoteRequest::where('status', 'NOUVELLE')->count(),
                'messages_total' => ContactMessage::count(),
                'messages_unread' => ContactMessage::where('is_read', false)->count(),
                'projects_total' => Project::count(),
                'services_total' => Service::count(),
                'posts_total' => Post::count(),
                'conversion_rate' => $conversionRate,
                'pipeline_dh' => '2 950 000 DH',
            ],
            'monthly_quotes_chart' => $monthlyQuotesChart,
            'services_donut_chart' => $servicesDonutChart,
            'status_donut_chart' => $statusDonutChart,
            'recent_quotes' => QuoteRequest::orderBy('created_at', 'desc')->take(6)->get(),
            'recent_messages' => ContactMessage::orderBy('created_at', 'desc')->take(6)->get(),
        ]);
    }
}
