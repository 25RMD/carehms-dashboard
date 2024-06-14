// Import necessary components

'use client'
import WidgetCard from '../../components/cards/widget-card';
import CustomTooltip from '../../components/charts/custom-tooltip';
import {
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ComposedChart,
    ResponsiveContainer,
    LabelList,
} from 'recharts';
import { useMedia } from '../../app/hooks/use-media';
import SimpleBar from '../../components/ui/simplebar';
import DropdownAction from '../../components/charts/dropdown-action';
import { Title } from 'rizzui';
import cn from '../../app/utils/class-names';
import TrendingUpIcon from '../../components/icons/trending-up';
import { useTheme } from 'next-themes';
import { formatNumber } from '../../app/utils/format-number';

const data = [
    {
      label: 'Sun',
      'New Patients': 806,
      'Returning Patients': 584,
      'Staff Registration': 403,
    },
    {
      label: 'Mon',
      'New Patients': 740,
      'Returning Patients': 923,
      'Staff Registration': 370,
    },
    {
      label: 'Tue',
      'New Patients': 627,
      'Returning Patients': 784,
      'Staff Registration': 313.5,
    },
    {
      label: 'Wed',
      'New Patients': 915,
      'Returning Patients': 759,
      'Staff Registration': 457.5,
    },
    {
      label: 'Thu',
      'New Patients': 850,
      'Returning Patients': 923,
      'Staff Registration': 425,
    },
    {
      label: 'Fri',
      'New Patients': 703,
      'Returning Patients': 587,
      'Staff Registration': 351.5,
    },
    {
      label: 'Sat',
      'New Patients': 923,
      'Returning Patients': 805,
      'Staff Registration': 461.5,
    },
];

const appointmentLegend = [
    { name: 'New Patients', colorIndex: 0  },
    { name: 'Returning Patients', colorIndex: 1  },
    { name: 'Staff Registration', colorIndex: 2  },
];

const COLORS = [
    { dark: '#9747FF', light: '#9747FF' },
    { dark: '#5647FF', light: '#5647FF' },
    { dark: '#FF479F', light: '#FF479F' },
];

const viewOptions = [
    {
        value: 'Daily',
        label: 'Daily',
    },
    {
        value: 'Monthly',
        label: 'Monthly',
    },
];

export default function TotalAppointment({ className }) {
    const { theme } = useTheme();
    const isTablet = useMedia('(max-width: 800px)', false);

    const handleChange = (viewType) => {
        console.log('viewType', viewType); // Handle view type change here
    };

    return (
        <WidgetCard
            title="Total Patient Registration"
            titleClassName="text-gray-700 font-semibold sm:text-sm font-[aeonik]"
            headerClassName="items-center"
            action={
                <div className="flex items-center gap-5">
                    <CustomLegend className="hidden lg:mt-0 lg:inline-flex" />
                    <DropdownAction
                        className="rounded-md border"
                        options={viewOptions}
                        onChange={handleChange}
                        dropdownClassName="!z-0"
                    />
                </div>
            }
            className={cn('h-full w-full', className)}
        >
            <div className="mb-4 mt-1 flex items-center gap-2">
                <Title as="h2" className="font-inter font-bold">
                    2834
                </Title>
                <span className="flex items-center gap-1 text-green">
                    <TrendingUpIcon className="h-auto w-5" />
                    <span className="font-semibold leading-none"> +28.00%</span>
                </span>
            </div>
            <CustomLegend className="mb-4 mt-0 inline-flex lg:hidden" />
            <SimpleBar>
                <div className="h-full w-full pt-1">
                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                        {...(isTablet && { minWidth: '1100px' })}
                    >
                        <ComposedChart
                            barGap={8}
                            data={data}
                            margin={{
                                left: -15,
                                top: 0,
                            }}
                            className="[&_.recharts-tooltip-cursor]:fill-opacity-20 dark:[&_.recharts-tooltip-cursor]:fill-opacity-10 [&_.recharts-cartesian-axis-tick-value]:fill-gray-500 rtl:[&_.recharts-cartesian-axis.yAxis]:-translate-x-12 [&_.recharts-xAxis.xAxis]:translate-y-2.5 [&_path.recharts-rectangle]:!stroke-none"
                        >
                            <CartesianGrid
                                vertical={false}
                                strokeOpacity={0.435}
                                strokeDasharray="8 10"
                            />
                            <XAxis dataKey="label" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} tickFormatter={(label) => label} />
                            <Tooltip content={<CustomTooltip />} cursor={false} />
                            <Bar
                                dataKey="New Patients"
                                fill={theme ? COLORS[0][theme] : COLORS[0].light}
                                stroke={theme ? COLORS[0][theme] : COLORS[0].light}
                                barSize={35}
                                radius={[10, 10, 10, 10]}
                            >
                                <LabelList dataKey="New Patients" content={<CustomizedLabel />} />
                            </Bar>
                            <Bar
                                dataKey="Returning Patients"
                                fill={theme ? COLORS[1][theme] : COLORS[1].light}
                                stroke={theme ? COLORS[1][theme] : COLORS[1].light}
                                barSize={35}
                                radius={[10, 10, 10, 10]}
                            >
                                <LabelList dataKey="Returning Patients" content={<CustomizedLabel />} />
                            </Bar>
                            <Bar
                                dataKey="Staff Registration"
                                fill={theme ? COLORS[2][theme] : COLORS[2].light}
                                stroke={theme ? COLORS[2][theme] : COLORS[2].light}
                                barSize={35 }
                                radius={[10, 10, 10, 10]}
                            >
                                <LabelList dataKey="Staff Registration" content={<CustomizedLabel />} />
                            </Bar>
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </SimpleBar>
        </WidgetCard>
    );
}

function CustomLegend({ className = ''}) {
  const { theme } = useTheme(); // Assuming useTheme is a hook to access theme

  return (
    <div
      className={cn('mt-2 flex flex-wrap items-start gap-3 lg:gap-5', className)}
    >
      {appointmentLegend.map((item, index) => (
        <div key={item.name} className="flex items-center gap-1.5 text-sm font-medium">
          <span
            className="-mt-0.5 h-3 w-3 rounded-sm"
            style={{ backgroundColor: COLORS[item.colorIndex][theme] || COLORS[item.colorIndex].light }} // Fallback to light if theme is undefined
          />
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}

function CustomizedLabel({ x, y, width, height, value }) {
    const radius = 8;
  
    return (
      <g>
        <rect
          x={x + 3}
          y={y + 3}
          width={width - 6}
          height={20}
          rx={radius}
          fill="#ffffff"
        />
        <text
          x={x + width / 2}
          y={y + 14}
          fill="currentColor"
          className="text-xs font-medium text-gray-800 dark:text-gray-200"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {formatNumber(value)}
        </text>
      </g>
    );
}
