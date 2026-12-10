import React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Tab,
  Tabs,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import FadeInSection from "./FadeInSection";

function TabPanel(props) {
  const { children, value, index, isMobile, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={
        isMobile ? `full-width-tabpanel-${index}` : `vertical-tabpanel-${index}`
      }
      aria-labelledby={
        isMobile ? `full-width-tab-${index}` : `vertical-tab-${index}`
      }
      {...other}
    >
      {value === index && <Box sx={{ p: { xs: 2, sm: 3 } }}>{children}</Box>}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
  isMobile: PropTypes.bool,
};

function a11yProps(index, isMobile) {
  if (isMobile) {
    return {
      id: "full-width-tab-" + index,
      "aria-controls": "full-width-tabpanel-" + index,
    };
  } else {
    return {
      id: "vertical-tab-" + index,
      "aria-controls": "vertical-tabpanel-" + index,
    };
  }
}

const JobList = () => {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const experienceItems = {
    "Arvys Technology": {
      jobTitle: "Software Engineer | IT Instructor @",
      duration: "SEPT 2025 - PRESENT",
      desc: [
        "Mentored and trained junior engineers, fostering a culture of knowledge sharing and continuous learning",
        "Developed and deployed a real-time bidding system that processes millions of requests per second, ensuring low latency and high availability",
      ],
    },
    "World Brain Technology": {
      jobTitle: "Software Engineer @",
      duration: "NOV 2023 - JAN 2025",
      desc: [
        "Designed and developed a mobile church hymn book application, providing users with easy access to a digital collection of hymns. Implemented intuitive navigation, hymn categorization, and search functionality to enhance accessibility, improve the worship experience, and make finding and singing hymns more convenient for church members.",
        "Developed a multiplayer storytelling platform that allows 3–5 players to collaboratively create stories in real time, leveraging Socket.IO for seamless communication and interactive gameplay.",
      ],
    },
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        bgcolor: "transparent",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        height: "auto",
        minHeight: 300,
      }}
    >
      <Tabs
        orientation={!isMobile ? "vertical" : "horizontal"}
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        sx={{
          borderRight: isMobile ? 0 : 1,
          borderBottom: isMobile ? 1 : 0,
          borderColor: "var(--lightest-navy)",
          "& .MuiTabs-indicator": {
            backgroundColor: "var(--green-bright)",
          },
          "& .MuiTabs-flexContainer": {
            borderBottom: isMobile ? "1px solid var(--lightest-navy)" : "none",
          },
        }}
      >
        {Object.keys(experienceItems).map((key, i) => (
          <Tab
            key={i}
            label={key}
            {...a11yProps(i, isMobile)}
            sx={{
              color: "var(--slate)",
              fontFamily: "NTR",
              fontSize: "14px",
              textAlign: isMobile ? "center" : "left",
              alignItems: isMobile ? "center" : "flex-start",
              textTransform: "none",
              padding: "10px 20px",
              minHeight: "48px",
              minWidth: isMobile ? "120px" : "auto",
              "&.Mui-selected": {
                color: "var(--green-bright)",
              },
              "&:hover": {
                color: "var(--green-bright)",
                backgroundColor: "var(--green-tint)",
              },
            }}
          />
        ))}
      </Tabs>
      <Box sx={{ flexGrow: 1 }}>
        {Object.keys(experienceItems).map((key, i) => (
          <TabPanel key={i} value={value} index={i} isMobile={isMobile}>
            <span className="font-['NTR'] text-[28px] font-bold text-(--lightest-slate) max-[800px]:text-[22px])">
              {experienceItems[key]["jobTitle"] + " "}
            </span>
            <span className="font-['NTR', sans-serif] text-[28px] font-bold text-(--green-bright)">
              {key}
            </span>
            <div className="font-['NTR', sans-serif] text-[18px] text-(--slate)">
              {experienceItems[key]["duration"]}
            </div>
            <ul className="list-none -ml-10 pt-6 max-w-162.5 font-['NTR',sans-serif] text-[20px]">
              {experienceItems[key].desc.map((descItem, i) => {
                return (
                  <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
                    <li className="relative pl-7.5 pb-4 text-[18px] text-(--slate) before:content-['▹'] before:absolute before:left-8 before:text-(--green-bright)">
                      <li className="pl-6">{descItem}</li>
                    </li>
                  </FadeInSection>
                );
              })}
            </ul>
          </TabPanel>
        ))}
      </Box>
    </Box>
  );
};

export default JobList;
