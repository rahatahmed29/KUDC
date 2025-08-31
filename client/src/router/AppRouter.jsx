import React from 'react';
import Home from '../pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import RegisterPage from '../pages/RegisterPage';
import UserList from '../pages/UserList';
import DashboardScreen from '../pages/DashboardScreen';
import EventDetails from '../pages/EventDetails'
import EventUpdate from '../pages/EventUpdate';
import CreateEvent from '../pages/CreateEvent';
import LoginForm from '../features/Auth/LoginForm';
import CompetitionDetails from '../features/Competition/CompetitionDetails';
import QuestionList from '../features/Question/QuestionList';
import CompetitionUpdate from '../features/Competition/CompetitionUpdate';
import CreateCompetition from '../features/Competition/CreateCompetition';
import ArticleDetails from '../features/Article/ArticleDetails';
import CompetitionRegForm from '../features/Competition/CompetitionRegForm';

function AppRouter() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="competition/register" element={<RegisterPage />} />

            <Route path='/events/:id' element={<EventDetails/>}/>
            <Route path='/article/:id' element={<ArticleDetails/>}/>
            
            <Route path='/competition/create' element={<CreateCompetition/>}/>
            <Route path='/competition/:id' element={<CompetitionDetails/>}/>
            <Route path='/competition/update/:id' element={<CompetitionUpdate/>}/>
            <Route path='/login' element={<LoginForm/>}/>
            <Route path='/dashboard/login' element={<LoginForm/>}/>
            <Route path='/questions/list' element={<QuestionList/>}/>
          </Route>
          <Route path="/user" element={<UserList />}></Route>
          <Route path="/dashboard" element={<DashboardScreen />}></Route>
          <Route path="/events/update/:id" element={<EventUpdate />}></Route>
          <Route path="/events/create/" element={<CreateEvent />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default AppRouter;
