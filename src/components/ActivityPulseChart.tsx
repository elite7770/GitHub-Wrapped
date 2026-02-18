'use client';

import { ResponsiveLine } from '@nivo/line';
import { motion } from 'framer-motion';
import { ActivityPulse } from '@/lib/analysis';

interface ActivityPulseChartProps {
    data: ActivityPulse[];
}

export default function ActivityPulseChart({ data }: ActivityPulseChartProps) {
    if (!data || data.length === 0) return null;

    // Transform data for Nivo Line
    const chartData = [
        {
            id: 'pulse',
            data: data.map(d => ({ x: d.label, y: d.commits })),
        },
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto" id="pulse">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="glass-card rounded-3xl p-10 relative overflow-hidden"
            >
                <div className="relative z-10 mb-8">
                    <h3 className="text-3xl font-bold mb-2">Weekly Rhythm</h3>
                    <p className="text-white/50">Your Commit Consistency Across the Week</p>
                </div>

                <div className="h-[300px] w-full relative z-10">
                    <ResponsiveLine
                        data={chartData}
                        margin={{ top: 20, right: 20, bottom: 50, left: 20 }}
                        xScale={{ type: 'point' }}
                        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false, reverse: false }}
                        yFormat=" >-.0f"
                        curve="catmullRom"
                        axisTop={null}
                        axisRight={null}
                        axisBottom={{
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 0,
                        }}
                        axisLeft={null}
                        enableGridX={false}
                        enableGridY={false}
                        enablePoints={true}
                        pointSize={10}
                        pointColor={{ theme: 'background' }}
                        pointBorderWidth={2}
                        pointBorderColor={{ from: 'serieColor' }}
                        pointLabelYOffset={-12}
                        enableArea={true}
                        areaOpacity={0.3}
                        colors={['#7f0df2']}
                        defs={[
                            {
                                id: 'gradientA',
                                type: 'linearGradient',
                                colors: [
                                    { offset: 0, color: 'inherit', opacity: 1 },
                                    { offset: 100, color: 'inherit', opacity: 0 },
                                ],
                            },
                        ]}
                        fill={[
                            { match: '*', id: 'gradientA' },
                        ]}
                        theme={{
                            axis: {
                                ticks: {
                                    text: {
                                        fill: '#ffffff60',
                                        fontSize: 12,
                                        fontFamily: 'Space Grotesk',
                                    },
                                },
                            },
                            crosshair: {
                                line: {
                                    stroke: '#7f0df2',
                                    strokeWidth: 1,
                                    strokeOpacity: 0.5,
                                },
                            },
                            tooltip: {
                                container: {
                                    background: '#0a0a0f',
                                    color: '#fff',
                                    fontSize: '12px',
                                    borderRadius: '8px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }
                            }
                        }}
                    />
                </div>

                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] -z-0 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            </motion.div>
        </section>
    );
}
