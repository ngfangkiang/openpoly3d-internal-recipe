// Asset: airport_security_scanner | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'airport_security_scanner',
    name: 'Airport Security Scanner',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'baggage_conveyor'],
    sceneTags: ['airport', 'security', 'scanner', 'xray', 'conveyor', 'baggage', 'machinery', 'terminal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terminal_ivory', options: ['terminal_ivory', 'customs_navy', 'cargo_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        conveyorLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.9, max: 2.8, step: 0.15 },
        hasRollerExtensions: { type: 'boolean', group: 'structure', default: true },
        hasMonitorTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terminal Checkpoint Hero',
            values: { colorway: 'terminal_ivory', accentColor: '', conveyorLength: 2.35, hasRollerExtensions: true, hasMonitorTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gate Scanner',
            values: { colorway: 'customs_navy', accentColor: '', conveyorLength: 1.9, hasRollerExtensions: false, hasMonitorTower: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cargo X-Ray Line',
            values: { colorway: 'cargo_hazard', accentColor: '', conveyorLength: 2.8, hasRollerExtensions: true, hasMonitorTower: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active Scan',
            values: { colorway: 'customs_navy', accentColor: '#00E5FF', conveyorLength: 2.5, hasRollerExtensions: true, hasMonitorTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Express Terminal Unit',
            values: { colorway: 'terminal_ivory', accentColor: '#3FB950', conveyorLength: 2.2, hasRollerExtensions: false, hasMonitorTower: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_metal_detector_gate', 'airport_baggage_trolley', 'airport_checkin_kiosk', 'airport_stanchion_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terminal_ivory', 'customs_navy', 'cargo_hazard'], 'terminal_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const conveyorLength = clamp(options.conveyorLength, 1.9, 2.8, 2.35);
    const hasRollerExtensions = options.hasRollerExtensions !== undefined ? Boolean(options.hasRollerExtensions) : true;
    const hasMonitorTower = options.hasMonitorTower !== undefined ? Boolean(options.hasMonitorTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, conveyorLength, hasRollerExtensions, hasMonitorTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terminal_ivory: { body: '#DDE3EA', trim: '#394452', steel: '#B8C4D0', bin: '#2F6FD6', glow: '#00E5FF', alert: '#FF3B4E', bag: '#C95A3B' },
        customs_navy: { body: '#2D4363', trim: '#222A36', steel: '#C2CDD8', bin: '#D4A24C', glow: '#3FB950', alert: '#FF453A', bag: '#4A6FA5' },
        cargo_hazard: { body: '#D99B26', trim: '#2A2F36', steel: '#A8B4C0', bin: '#3A414A', glow: '#FF9E2C', alert: '#FF2D55', bag: '#3B6E5C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terminal_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedLen = conveyorLength * S;
    const extLen = hasRollerExtensions ? 0.44 * S : 0;
    const beltY = 0.76 * S;
    const tunnelInnerH = 0.56 * S;
    const tunnelRoofH = 0.24 * S;

    const L = strictLayout({
        S,
        bedLen,
        halfBed: bedLen * 0.5,
        extLen,
        portX: bedLen * 0.5 + extLen,
        beltY,
        beltD: 0.62 * S,
        bedH: 0.14 * S,
        bedD: 0.68 * S,
        tunnelW: 0.94 * S,
        tunnelD: 0.88 * S,
        tunnelWallT: 0.11 * S,
        tunnelInnerH,
        tunnelRoofH,
        tunnelTopY: beltY + tunnelInnerH + tunnelRoofH,
        pedestalW: 0.86 * S,
        pedestalD: 0.80 * S,
        pedestalTopY: 0.62 * S,
        footH: 0.06 * S,
        rDrum: 0.058 * S,
        rRoller: 0.026 * S,
        rBeacon: 0.052 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_scan_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_scan_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_scan_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDrum = makeMat('mat_scan_drum', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_scan_rotor', 'metal_hardware', {
        color: '#E6EEF5', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_scan_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCurtain = makeMat('mat_scan_curtain', 'secondary_trim', {
        color: '#343B44', roughness: 0.82, metalness: 0.03, microKind: 'rubber'
    });
    const matBin = makeMat('mat_scan_bin', 'cloth_accent', {
        color: pal.bin, roughness: 0.48, metalness: 0.04
    });
    const matBag = makeMat('mat_scan_bag', 'cloth_accent', {
        color: pal.bag, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_scan_glass', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_scan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlert = makeMat('mat_scan_alert', 'emissive_core', {
        color: pal.alert, roughness: 0.18, metalness: 0.06,
        emissive: pal.alert, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: pal.alert, dayEmissiveIntensity: 0.28, nightEmissive: pal.alert, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matRubber, { scrollUV: [0.22, 0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terminal_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scan_body) matByName.mat_scan_body.color.set(p.body);
        if (matByName.mat_scan_trim) matByName.mat_scan_trim.color.set(p.trim);
        if (matByName.mat_scan_steel) matByName.mat_scan_steel.color.set(p.steel);
        if (matByName.mat_scan_drum) matByName.mat_scan_drum.color.set(p.steel);
        if (matByName.mat_scan_bin) matByName.mat_scan_bin.color.set(p.bin);
        if (matByName.mat_scan_bag) matByName.mat_scan_bag.color.set(p.bag);
        if (matByName.mat_scan_glow) {
            matByName.mat_scan_glow.color.set(g);
            setDayEmissive(matByName.mat_scan_glow, g, 0.38);
            setNightEmissive(matByName.mat_scan_glow, g, 1.55);
        }
        if (matByName.mat_scan_alert) {
            matByName.mat_scan_alert.color.set(p.alert);
            setDayEmissive(matByName.mat_scan_alert, p.alert, 0.28);
            setNightEmissive(matByName.mat_scan_alert, p.alert, 1.35);
        }
    });

    const matHazardDecal = makeCanvasDecal('mat_scan_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
        for (let i = 0; i < 3; i++) {
            const a0 = i * (Math.PI * 2 / 3) - Math.PI * 0.5 - 0.42;
            const a1 = a0 + 0.84;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.40);
            ctx2d.arc(w * 0.5, h * 0.40, w * 0.24, a0, a1);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION X-RAY', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.45 });

    const matXrayScreen = makeCanvasDecal('mat_scan_xray_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1624';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#18344E';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 44); ctx2d.lineTo(gx, h - 28); ctx2d.stroke();
        }
        for (let gy = 56; gy < h - 28; gy += 44) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.fillStyle = '#10243A';
        ctx2d.fillRect(0, 0, w, 40);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DUAL-ENERGY X-RAY · CLEAR', 18, 27, w * 0.68);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('OK 04', w - 18, 27, w * 0.24);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.fillStyle = 'rgba(255, 158, 44, 0.42)';
        ctx2d.lineWidth = 5;
        ctx2d.fillRect(88, 86, 286, 176);
        ctx2d.strokeRect(88, 86, 286, 176);
        ctx2d.fillStyle = 'rgba(0, 174, 255, 0.72)';
        ctx2d.fillRect(114, 114, 116, 82);
        ctx2d.strokeStyle = '#6AE3FF';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(114, 114, 116, 82);
        ctx2d.fillStyle = 'rgba(63, 185, 80, 0.78)';
        ctx2d.fillRect(256, 128, 86, 48);
        ctx2d.fillStyle = 'rgba(255, 196, 61, 0.80)';
        ctx2d.beginPath();
        ctx2d.ellipse(294, 214, 48, 24, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#8FAEC9';
        ctx2d.font = 'bold 16px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ORG: 62%   MET: 24%   DEN: 14%', 18, h - 10, w - 36);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    const matControlDecal = makeCanvasDecal('mat_scan_ctrl', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B212B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4B5768';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        const cols = ['#3FB950', '#00E5FF', '#F2C12E', '#FF3B4E'];
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = cols[i];
            ctx2d.fillRect(26 + i * 54, 44, 40, 44);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BELT · SCAN · STOP', w * 0.5, 146, w * 0.84);
        ctx2d.fillStyle = '#2E3846';
        ctx2d.fillRect(28, 174, w - 56, 48);
    }, { width: 256, height: 256, roughness: 0.34, dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.18, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.72 });

    // 1. Primary Chassis Pedestal & Leveling Feet
    const pedestal = markNamedPart(makeMesh(
        'scan_pedestal_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalTopY - L.footH, L.pedestalD, 0.032 * S, 2, L.smooth)),
        matTrim
    ));
    pedestal.position.set(0, L.footH + (L.pedestalTopY - L.footH) * 0.5, 0);
    animGroup.add(pedestal);

    const footGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.028 * S], [0.030 * S, 0.032 * S], [0.030 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`scan_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.pedestalW * 0.38), 0, sz * (L.pedestalD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Conveyor Bed, Belt, Traction Cleats & End Legs
    const conveyorBed = markNamedPart(makeMesh(
        'scan_conveyor_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedLen, L.bedH, L.bedD, 0.022 * S, 2, L.smooth)),
        matTrim
    ));
    conveyorBed.position.set(0, L.beltY - L.bedH * 0.5 - 0.015 * S, 0);
    animGroup.add(conveyorBed);

    const beltMesh = markNamedPart(makeMesh(
        'scan_conveyor_belt',
        makeRoundedBox(L.bedLen - 0.04 * S, 0.032 * S, L.beltD, 0.008 * S, 1, 2.4),
        matRubber
    ));
    beltMesh.position.set(0, L.beltY - 0.004 * S, 0);
    animGroup.add(beltMesh);

    const cleatGeo = makeRoundedBox(0.022 * S, 0.010 * S, L.beltD - 0.04 * S, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (let ci = 0; ci < 2; ci++) {
            const cx = sx * (L.tunnelW * 0.5 + 0.18 * S + ci * 0.24 * S);
            if (Math.abs(cx) < L.halfBed - 0.12 * S) {
                const cleat = makeMesh(`scan_belt_cleat_${sx > 0 ? 'out' : 'in'}_${ci + 1}`, cleatGeo, matCurtain);
                cleat.position.set(cx, L.beltY + 0.014 * S, 0);
                animGroup.add(cleat);
            }
        }
    }
    cleatGeo.dispose();

    const railGeo = makeRoundedBox(L.bedLen - 0.08 * S, 0.055 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`scan_conveyor_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(0, L.beltY + 0.015 * S, sz * (L.bedD * 0.5 + 0.010 * S));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const legH = L.beltY - L.bedH - 0.01 * S;
    const legGeo = makeRoundedBox(0.068 * S, legH, 0.068 * S, 0.012 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.105 * S, 0.034 * S, 0.105 * S, 0.010 * S, 1, 2.4);
    const crossGeo = makeRoundedBox(0.045 * S, 0.045 * S, L.bedD - 0.10 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.halfBed - 0.14 * S);
        for (const sz of [-1, 1]) {
            const lz = sz * (L.bedD * 0.5 - 0.07 * S);
            const leg = makeMesh(`scan_end_leg_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matSteel);
            leg.position.set(lx, legH * 0.5 + 0.02 * S, lz);
            animGroup.add(leg);
            const pad = makeMesh(`scan_end_pad_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(lx, 0.017 * S, lz);
            animGroup.add(pad);
        }
        const cross = makeMesh(`scan_end_cross_${sx > 0 ? 'r' : 'l'}`, crossGeo, matTrim);
        cross.position.set(lx, 0.24 * S, 0);
        animGroup.add(cross);
    }
    legGeo.dispose();
    padGeo.dispose();
    crossGeo.dispose();

    // 3. Spinning Conveyor Drive Drum (gear_pivot) & Passive Exit Drum
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.halfBed, L.beltY - 0.065 * S, 0], {
        role: 'conveyor_drive_drum', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -L.beltD * 0.49], [L.rDrum, -L.beltD * 0.49], [L.rDrum, L.beltD * 0.49], [0, L.beltD * 0.49]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('scan_drive_drum', drumGeo, matDrum)));
    const drumFlangeGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rDrum * 1.18, -0.014 * S], [L.rDrum * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 14);
    drumFlangeGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const fl = makeMesh(`scan_drum_flange_${sz > 0 ? 'f' : 'b'}`, drumFlangeGeo, matTrim);
        fl.position.set(0, 0, sz * (L.beltD * 0.49));
        gearPivot.add(fl);
    }
    const exitDrum = makeMesh('scan_exit_drum', drumGeo, matDrum);
    exitDrum.position.set(L.halfBed, L.beltY - 0.065 * S, 0);
    animGroup.add(exitDrum);
    drumGeo.dispose();
    drumFlangeGeo.dispose();

    // 4. Hollow X-Ray Tunnel Hood (Front Wall, Rear Wall, Crown Canopy, Portal Collars)
    const wallH = L.tunnelInnerH + 0.08 * S;
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, wallH, L.tunnelWallT, 0.026 * S, 2, L.smooth));
    const frontWall = markNamedPart(makeMesh('scan_tunnel_wall_front', wallGeo, matBody));
    frontWall.position.set(0, L.beltY + wallH * 0.5 - 0.04 * S, L.tunnelD * 0.5 - L.tunnelWallT * 0.5);
    const rearWall = markNamedPart(makeMesh('scan_tunnel_wall_rear', wallGeo, matBody));
    rearWall.position.set(0, L.beltY + wallH * 0.5 - 0.04 * S, -(L.tunnelD * 0.5 - L.tunnelWallT * 0.5));
    animGroup.add(frontWall, rearWall);
    wallGeo.dispose();

    const tunnelRoof = markNamedPart(makeMesh(
        'scan_tunnel_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW + 0.02 * S, L.tunnelRoofH, L.tunnelD + 0.02 * S, 0.042 * S, 2, L.smooth)),
        matBody
    ));
    tunnelRoof.position.set(0, L.beltY + L.tunnelInnerH + L.tunnelRoofH * 0.5, 0);
    animGroup.add(tunnelRoof);

    const crownCap = markNamedPart(makeMesh(
        'scan_emitter_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW * 0.64, 0.085 * S, L.tunnelD * 0.68, 0.024 * S, 2, L.smooth, 0.90)),
        matTrim
    ));
    crownCap.position.set(-0.08 * S, L.tunnelTopY + 0.036 * S, 0);
    animGroup.add(crownCap);

    // Portal Trim Frames & Active Scan LED Strips
    const portalBarGeo = makeRoundedBox(0.055 * S, 0.048 * S, L.tunnelD - 0.06 * S, 0.012 * S, 1, 2.5);
    const ledStripGeo = makeRoundedBox(0.016 * S, 0.020 * S, L.beltD - 0.06 * S, 0.004 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const px = sx * (L.tunnelW * 0.5 + 0.018 * S);
        const pBar = makeMesh(`scan_portal_lintel_${sx > 0 ? 'out' : 'in'}`, portalBarGeo, matTrim);
        pBar.position.set(px, L.beltY + L.tunnelInnerH + 0.015 * S, 0);
        animGroup.add(pBar);
        const led = makeMesh(`scan_portal_led_${sx > 0 ? 'out' : 'in'}`, ledStripGeo, matGlow, false);
        led.position.set(px + sx * 0.026 * S, L.beltY + L.tunnelInnerH + 0.015 * S, 0);
        animGroup.add(led);
    }
    portalBarGeo.dispose();
    ledStripGeo.dispose();

    // Lead-Lined Radiation Curtain Strips (Entry & Exit)
    const stripH = L.tunnelInnerH - 0.03 * S;
    const stripGeo = makeRoundedBox(0.014 * S, stripH, 0.088 * S, 0.004 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const cx = sx * (L.tunnelW * 0.5 - 0.035 * S);
        for (let si = 0; si < 6; si++) {
            const cz = -0.25 * S + si * 0.10 * S;
            const strip = makeMesh(`scan_curtain_${sx > 0 ? 'out' : 'in'}_${si + 1}`, stripGeo, matCurtain);
            strip.position.set(cx + (si % 2 === 0 ? 0.006 * S : -0.006 * S), L.beltY + 0.035 * S + stripH * 0.5, cz);
            animGroup.add(strip);
        }
    }
    stripGeo.dispose();

    // 5. Front Fascia Details, Hazard Decals & E-Stop Button
    mountSurfaceDecal('scan_hazard_front', frontWall, matHazardDecal, [0.22 * S, 0.22 * S], {
        face: '+z', offsetUV: [0.24 * S, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('scan_ctrl_panel', frontWall, matControlDecal, [0.26 * S, 0.22 * S], {
        face: '+z', offsetUV: [-0.08 * S, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const estopHousing = makeMesh('scan_estop_housing', makeRoundedBox(0.095 * S, 0.095 * S, 0.045 * S, 0.012 * S, 1, 2.4), matTrim);
    estopHousing.position.set(0.38 * S, L.beltY + 0.34 * S, L.tunnelD * 0.5 + 0.015 * S);
    const estopBtnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.034 * S, 0.020 * S], [0.034 * S, 0.038 * S], [0, 0.042 * S]], 12);
    estopBtnGeo.rotateX(Math.PI * 0.5);
    const estopBtn = markNamedPart(makeMesh('scan_estop_button', estopBtnGeo, matAlert));
    estopBtn.position.set(0.38 * S, L.beltY + 0.34 * S, L.tunnelD * 0.5 + 0.034 * S);
    animGroup.add(estopHousing, estopBtn);
    estopBtnGeo.dispose();

    // 6. Back-3/4 Polish: Recessed Service Bay, Cooling Louvers, Conduit Box & Rear Caution Badge
    const serviceDoor = markNamedPart(makeMesh(
        'scan_rear_service_door',
        makeRecessedPanel(0.46 * S, 0.38 * S, 0.04 * S, 0.035 * S, 0.020 * S, 0.008 * S, { face: '-z' }),
        matTrim
    ));
    serviceDoor.position.set(-0.14 * S, L.beltY + 0.24 * S, -(L.tunnelD * 0.5 + 0.014 * S));
    animGroup.add(serviceDoor);

    const louverGeo = makeRoundedBox(0.32 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const fin = makeMesh(`scan_rear_louver_${li + 1}`, louverGeo, matSteel);
        fin.position.set(0.26 * S, L.beltY + 0.14 * S + li * 0.072 * S, -(L.tunnelD * 0.5 + 0.010 * S));
        animGroup.add(fin);
    }
    louverGeo.dispose();

    mountSurfaceDecal('scan_hazard_rear', rearWall, matHazardDecal, [0.20 * S, 0.20 * S], {
        face: '-z', offsetUV: [-0.26 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitBox = makeMesh('scan_rear_conduit_box', makeRoundedBox(0.24 * S, 0.20 * S, 0.09 * S, 0.016 * S, 1, 2.5), matSteel);
    conduitBox.position.set(0.22 * S, 0.32 * S, -(L.pedestalD * 0.5 + 0.035 * S));
    animGroup.add(conduitBox);

    // 7. Overhead Rotating Optical Beacon (rotor_pivot — asymmetric right crown focal accent)
    const beaconX = 0.28 * S;
    const beaconZ = 0.16 * S;
    const beaconCollar = markNamedPart(makeMesh(
        'scan_beacon_collar',
        makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.045 * S], [0.070 * S, 0.068 * S], [0, 0.068 * S]], 14),
        matSteel
    ));
    beaconCollar.position.set(beaconX, L.tunnelTopY - 0.012 * S, beaconZ);
    animGroup.add(beaconCollar);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [beaconX, L.tunnelTopY + 0.095 * S, beaconZ], {
        role: 'warning_beacon_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHub = makeMesh('scan_beacon_reflector', makeRoundedBox(L.rBeacon * 1.15, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.4), matRotor);
    const rotorEmitter = makeMesh('scan_beacon_emitter', new THREE.SphereGeometry(L.rBeacon * 0.56, 10, 8), matGlow, false);
    rotorPivot.add(rotorHub, rotorEmitter);

    const beaconDome = makeMesh(
        'scan_beacon_dome',
        makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.092 * S], [0.054 * S, 0.128 * S], [0.028 * S, 0.146 * S], [0, 0.152 * S]], 16),
        matGlass,
        false
    );
    beaconDome.position.set(beaconX, L.tunnelTopY + 0.050 * S, beaconZ);
    animGroup.add(beaconDome);

    // 8. Articulated Operator X-Ray Monitor Arm & Console (hasMonitorTower)
    if (hasMonitorTower) {
        const postX = -0.34 * S;
        const postZ = L.tunnelD * 0.5 + 0.08 * S;
        const mountBracket = makeMesh('scan_arm_bracket', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.018 * S, 1, 2.5), matTrim);
        mountBracket.position.set(postX, L.tunnelTopY - 0.14 * S, L.tunnelD * 0.5 + 0.03 * S);
        animGroup.add(mountBracket);

        makeStrutBetween('scan_arm_mast', [postX, L.tunnelTopY - 0.14 * S, postZ], [postX, L.tunnelTopY + 0.24 * S, postZ], 0.034 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

        const monitorYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [postX, L.tunnelTopY + 0.24 * S, postZ], {
            role: 'operator_monitor_swivel', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-55, 55] }
        }));
        const monitorOffset = makeOffsetGroup(monitorYawPivot, 'monitor_tilt_offset', { rot: [-0.10, 0.18, 0], pos: [0, 0, 0] });

        const monitorBezel = markNamedPart(makeMesh(
            'scan_xray_monitor',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.36 * S, 0.065 * S, 0.034 * S, 0.022 * S, 0.012 * S, { face: '+z' })),
            matTrim
        ));
        monitorBezel.position.set(0, 0.14 * S, 0.06 * S);
        monitorOffset.add(monitorBezel);

        mountSurfaceDecal('scan_xray_display', monitorBezel, matXrayScreen, [0.47 * S, 0.28 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: monitorOffset
        });

        const monitorNeck = makeMesh('scan_monitor_neck', makeRoundedBox(0.08 * S, 0.12 * S, 0.07 * S, 0.014 * S, 1, 2.4), matSteel);
        monitorNeck.position.set(0, 0.02 * S, 0.01 * S);
        monitorOffset.add(monitorNeck);

        // Compact Operator Keyboard & Trackball Shelf on Front Pedestal
        const shelfDesk = markNamedPart(makeMesh('scan_operator_shelf', makeRoundedBox(0.42 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5), matBody));
        shelfDesk.position.set(-0.22 * S, L.beltY + 0.04 * S, L.tunnelD * 0.5 + 0.12 * S);
        shelfDesk.rotation.x = 0.22;
        animGroup.add(shelfDesk);
        makeStrutBetween('scan_shelf_brace_l', [-0.36 * S, L.beltY - 0.14 * S, L.tunnelD * 0.5 - 0.01 * S], [-0.36 * S, L.beltY + 0.02 * S, L.tunnelD * 0.5 + 0.16 * S], 0.018 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
        makeStrutBetween('scan_shelf_brace_r', [-0.08 * S, L.beltY - 0.14 * S, L.tunnelD * 0.5 - 0.01 * S], [-0.08 * S, L.beltY + 0.02 * S, L.tunnelD * 0.5 + 0.16 * S], 0.018 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
    }

    // 9. Stainless Gravity Roller Extensions & Security Luggage Bin (hasRollerExtensions)
    if (hasRollerExtensions) {
        const extRailGeo = makeRoundedBox(L.extLen + 0.04 * S, 0.085 * S, 0.036 * S, 0.010 * S, 1, 2.5);
        const extRollerGeo = makeLatheProfile([[0, -L.beltD * 0.48], [L.rRoller, -L.beltD * 0.48], [L.rRoller, L.beltD * 0.48], [0, L.beltD * 0.48]], 10);
        extRollerGeo.rotateX(Math.PI * 0.5);
        const extLegH = L.beltY - 0.075 * S;
        const extLegGeo = makeRoundedBox(0.052 * S, extLegH, 0.052 * S, 0.010 * S, 1, 2.5);
        const extPadGeo = makeRoundedBox(0.085 * S, 0.030 * S, 0.085 * S, 0.008 * S, 1, 2.4);

        for (const sx of [-1, 1]) {
            const extCenterX = sx * (L.halfBed + L.extLen * 0.5);
            for (const sz of [-1, 1]) {
                const eRail = makeMesh(`scan_ext_rail_${sx > 0 ? 'out' : 'in'}_${sz > 0 ? 'f' : 'b'}`, extRailGeo, matSteel);
                eRail.position.set(extCenterX, L.beltY - 0.045 * S, sz * (L.bedD * 0.5 - 0.015 * S));
                animGroup.add(eRail);

                const eLeg = makeMesh(`scan_ext_leg_${sx > 0 ? 'out' : 'in'}_${sz > 0 ? 'f' : 'b'}`, extLegGeo, matSteel);
                eLeg.position.set(sx * (L.portX - 0.07 * S), extLegH * 0.5 + 0.015 * S, sz * (L.bedD * 0.5 - 0.04 * S));
                animGroup.add(eLeg);

                const ePad = makeMesh(`scan_ext_pad_${sx > 0 ? 'out' : 'in'}_${sz > 0 ? 'f' : 'b'}`, extPadGeo, matRubber);
                ePad.position.set(sx * (L.portX - 0.07 * S), 0.015 * S, sz * (L.bedD * 0.5 - 0.04 * S));
                animGroup.add(ePad);
            }
            for (let ri = 0; ri < 4; ri++) {
                const rx = sx * (L.halfBed + 0.07 * S + ri * 0.10 * S);
                const roller = makeMesh(`scan_ext_roller_${sx > 0 ? 'out' : 'in'}_${ri + 1}`, extRollerGeo, matSteel);
                roller.position.set(rx, L.beltY - 0.026 * S, 0);
                animGroup.add(roller);
            }
        }
        extRailGeo.dispose();
        extRollerGeo.dispose();
        extLegGeo.dispose();
        extPadGeo.dispose();

        // Molded Security Tray + Carry-On Bag on Entry Conveyor
        const binGroup = makeGroup('scan_luggage_tray_group');
        const trayX = -(L.tunnelW * 0.5 + 0.34 * S);
        binGroup.position.set(trayX, L.beltY + 0.012 * S, 0);
        const trayMesh = markNamedPart(makeMesh(
            'scan_security_tray',
            makeRecessedPanel(0.46 * S, 0.11 * S, 0.36 * S, 0.028 * S, 0.082 * S, 0.012 * S, { upAxis: '+y' }),
            matBin
        ));
        trayMesh.position.set(0, 0.055 * S, 0);
        const carryOn = markNamedPart(makeMesh(
            'scan_carryon_bag',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.26 * S, 0.036 * S, 2, 2.3)),
            matBag
        ));
        carryOn.position.set(0, 0.14 * S, 0);
        const bagHandle = makeMesh('scan_carryon_handle', makeRoundedBox(0.14 * S, 0.038 * S, 0.042 * S, 0.010 * S, 1, 2.4), matTrim);
        bagHandle.position.set(0, 0.262 * S, 0);
        binGroup.add(trayMesh, carryOn, bagHandle);
        animGroup.add(binGroup);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.beltY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.beltY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [L.tunnelW * 0.5 + 0.28 * S, L.beltY + 0.015 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([pedestal, frontWall, rearWall, tunnelRoof, crownCap], { name: 'col_scanner_tunnel', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(conveyorBed, { name: 'col_scanner_conveyor', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}