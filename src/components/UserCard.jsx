import React from 'react';
import { User, Award, Mail } from 'lucide-react';

const UserCard = ({ user }) => {
  return (
    <div 
      className="card bg-dark border-secondary h-100 shadow-lg" 
      style={{ borderRadius: '1.5rem', borderLeft: '5px solid #7c3aed' }}
    >
      <div className="card-body p-4 d-flex flex-column align-items-center text-center">
        
        {/* ส่วนที่จัดการรูปโปรไฟล์ / ไอคอน */}
        <div 
          // เปลี่ยนตรงนี้: ลบ p-3 ออกไป
          className="rounded-circle mb-3" 
          style={{ 
            backgroundColor: '#1a1a2e', 
            border: '3px solid #7c3aed', 
            width: '100px', 
            height: '100px',
            overflow: 'hidden', 
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          {user.profileImage ? (
            <img 
              src={user.profileImage}
              alt={user.name + " Profile"}
              style={{
                width: '100%', 
                height: '100%', 
                objectFit: 'cover'
              }}
            />
          ) : (
            <User size={48} color="#a78bfa" />
          )}
        </div>

        <h4 className="card-title text-white fw-bold mb-1">{user.name}</h4>
        <p className="small text-white mb-3">{user.email}</p>

        <div className="d-flex align-items-center gap-2 mb-3">
          <Award size={18} color="#fcd34d" />
          <span className="text-warning fw-semibold">{user.membershipLevel}</span>
        </div>

        <div className="w-100 mt-auto pt-3 border-top border-secondary">
          <div className="d-flex justify-content-around">
            <div>
              <h6 className="text-primary mb-0">{user.orders}</h6>
              <p className="small text-white mb-0">Orders</p>
            </div>
            <div>
              <h6 className="text-primary mb-0">฿{user.lifetimeSpend.toLocaleString()}</h6>
              <p className="small text-white mb-0">Spent</p>
            </div>
          </div>
        </div>

        <button 
          className="btn btn-primary w-100 mt-3 d-flex justify-content-center align-items-center gap-2"
          style={{ borderRadius: '2rem' }}
        >
          <Mail size={18} />
          Edit Profile
        </button>

      </div>
    </div>
  );
};

export default UserCard;