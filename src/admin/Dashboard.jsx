import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Seat from '../components/Seat';




export default function AdminDashboard() {
  return (
    <div>
      <Tabs>
        <TabList>
          <Tab>Overview</Tab>
          <Tab>Seats</Tab>
          <Tab>Movies</Tab>
          <Tab>Tickets</Tab>
        </TabList>

        <TabPanel>
          <h2>Any content 1</h2>
        </TabPanel>
        <TabPanel>
          <Seat/>
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
}
