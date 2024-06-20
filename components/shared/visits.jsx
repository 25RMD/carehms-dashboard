'use client';

import WidgetCard from '@/components/cards/widget-card';
import TrendingUpIcon from '@/components/icons/trending-up';
import { Title } from 'rizzui';
import cn from '@/utils/class-names';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Bar,
  LabelList,
  ComposedChart,
} from 'recharts';
import SimpleBar from 'simplebar-react';
import DropdownAction from '@/components/charts/dropdown-action';
import { formatNumber } from '@/utils/format-number';

const data = [
  {
    name: 'Gynecology',
    total: 530,
    fill: '#9747FF',
  },
  {
    name: 'Gynecology',
    total: 915,
    fill: '#404040',
  },
  {
    name: 'Gynecology',
    total: 785,
    fill: '#FF479F',
  },
  {
    name: 'Gynecology',
    total: 555,
    fill: '#FFE247',
  },
  {
    name: 'Gynecology',
    total: 915,
    fill: '#9747FF',
  },
  {
    name: 'Gynecology',
    total: 770,
    fill: '#404040',
  },
  {
    name: 'Gynecology',
    total: 600,
    fill: '#FF479F',
  },
];


export default function Department({ className }) {
  function handleChange(viewType) {
    console.log('viewType', viewType);
  }

  return (
    <div className='w-full'>
      <SimpleBar>
        <div className="h-[20rem] w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              layout="vertical"
              data={data}
              className="[&_.recharts-tooltip-cursor]:fill-opacity-20 dark:[&_.recharts-tooltip-cursor]:fill-opacity-10 [&_.recharts-cartesian-axis-tick-value]:fill-gray-300 dark:[&_.recharts-cartesian-axis-tick-value]:fill-gray-700 [&_path.recharts-rectangle]:!stroke-none"
            >
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                hide={true}
              />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                style={{ fontSize: 13, fontWeight: 500 }}
                width={100}
                className="rtl:-translate-x-24 [&_.recharts-text]:fill-gray-700"
              />
              <Bar dataKey="total" barSize={40} radius={[50, 50, 50, 50]}>
                <LabelList
                  position="right"
                  dataKey="total"
                  content={<CustomizedLabel />}
                />
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </SimpleBar>
    </div>
  );
}

function CustomizedLabel(props) {
  const { x, y, width, height, value } = props;
  const radius = 15;

  return (
    <g>
      <rect
        x={x + width - 47}
        y={y + 4}
        width={40}
        height={height - 8}
        rx={radius}
        fill="#ffffff"
      />
      <text
        y={y + 1 + height / 2}
        x={x + width - 27}
        fill="currentColor"
        className="text-[13px] font-medium text-gray-800 dark:text-gray-200"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {formatNumber(value)}
      </text>
    </g>
  );
}
