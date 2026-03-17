import { allEvents } from "@/mock/analyticsData"
import CardKPI from "@/component/CardKPI"
import { kpiConfig } from "@/types/ConfigKPI"


export default function Dashboard() {


    const topKPI = allEvents.kpi.slice(0, 3);
    const bottomKPI = allEvents.kpi.slice(3, 7);


    return (
        <main>
            <div>
                <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                        {
                            topKPI.map(item => {
                                const config = kpiConfig[item.key as keyof typeof kpiConfig]
                                return (
                                    <CardKPI key={item.key} name={item.label} value={item.value} icon={config.icon} />
                                )
                            })
                        }

                        <div>
                            
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {
                            bottomKPI.map(item => {
                                const config = kpiConfig[item.key as keyof typeof kpiConfig]
                                return (
                                    <CardKPI key={item.key} name={item.label} value={item.value} icon={config.icon} />
                                )
                            })
                        }
                    </div>
                </div>
                <div>
                    
                </div>
            </div>

        </main>
    )
}