// Asset: airport_baggage_xray_belt | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Airport security baggage X-ray scanner tunnel with conveyor belt, rotating drive rollers, lead curtains & operator station
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'airport_baggage_xray_belt',
    name: 'Airport Baggage X-Ray Belt',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'conveyor_belt', 'security_scanner'],
    sceneTags: ['airport', 'baggage', 'xray', 'scanner', 'conveyor', 'security', 'machinery', 'terminal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airport_silver', options: ['airport_silver', 'tactical_navy', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        hasMonitorStation: { type: 'boolean', group: 'structure', default: true },
        hasSecurityTrays: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terminal Silver Scanner', values: { colorway: 'airport_silver', accentColor: '', beltLength: 2.8, hasMonitorStation: true, hasSecurityTrays: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Checkpoint Unit', values: { colorway: 'tactical_navy', accentColor: '', beltLength: 2.2, hasMonitorStation: false, hasSecurityTrays: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Cargo X-Ray Line', values: { colorway: 'hazard_amber', accentColor: '', beltLength: 3.4, hasMonitorStation: true, hasSecurityTrays: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Screening', values: { colorway: 'tactical_navy', accentColor: '#00E5FF', beltLength: 2.8, hasMonitorStation: true, hasSecurityTrays: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Inline Conveyor Scanner', values: { colorway: 'airport_silver', accentColor: '#FF9E2C', beltLength: 3.0, hasMonitorStation: false, hasSecurityTrays: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_walkthrough_metal_detector', 'airport_checkin_kiosk', 'airport_baggage_cart', 'airport_boarding_gate_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airport_silver', 'tactical_navy', 'hazard_amber'], 'airport_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 2.2, 3.4, 2.8);
    const hasMonitorStation = options.hasMonitorStation !== undefined ? Boolean(options.hasMonitorStation) : true;
    const hasSecurityTrays = options.hasSecurityTrays !== undefined ? Boolean(options.hasSecurityTrays) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasMonitorStation, hasSecurityTrays, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        airport_silver: { body: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', roller: '#D4A24C', tray: '#2F6FD6', hazard: '#F2B705', glow: '#00E5FF' },
        tactical_navy: { body: '#364A63', frame: '#252C36', metal: '#A6B4C2', roller: '#C6CED8', tray: '#4B5E78', hazard: '#FF9E2C', glow: '#3FB950' },
        hazard_amber: { body: '#D99B26', frame: '#2E333B', metal: '#B8C4D0', roller: '#D4A24C', tray: '#3A414A', hazard: '#23272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.airport_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        beltLen: beltLength * S,
        halfBeltLen: beltLength * 0.5 * S,
        beltW: 0.62 * S,
        beltY: 0.74 * S,
        beltThick: 0.08 * S,
        railThick: 0.055 * S,
        railH: 0.14 * S,
        tunnelW: 1.08 * S,
        tunnelD: 0.94 * S,
        tunnelOpenH: 0.54 * S,
        tunnelOpenD: 0.68 * S,
        tunnelWallThick: 0.13 * S,
        tunnelRoofH: 0.24 * S,
        tunnelTopY: (0.74 + 0.54 + 0.24) * S,
        cabH: 0.56 * S,
        footH: 0.06 * S,
        rRoller: 0.048 * S,
        rGear: 0.072 * S,
        rLeg: 0.032 * S,
        rBeacon: 0.042 * S,
        hasMonitorStation,
        hasSecurityTrays
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_xray_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_xray_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matMetal = makeMat('mat_xray_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRoller = makeMat('mat_xray_roller', 'metal_hardware', {
        color: pal.roller, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBelt = makeMat('mat_xray_belt', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCurtain = makeMat('mat_xray_curtain', 'cloth_accent', {
        color: '#343A44', roughness: 0.64, metalness: 0.04, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_xray_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.40, metalness: 0.08
    });
    const matTray = makeMat('mat_xray_tray', 'cloth_accent', {
        color: pal.tray, roughness: 0.44, metalness: 0.04
    });
    const matLuggage = makeMat('mat_xray_luggage', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_xray_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_xray_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlertRed = makeMat('mat_xray_alert', 'emissive_core', {
        color: '#E53935', roughness: 0.16, metalness: 0.08,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.28, nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matBelt, { scrollUV: [0.35, 0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airport_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xray_body) matByName.mat_xray_body.color.set(p.body);
        if (matByName.mat_xray_frame) matByName.mat_xray_frame.color.set(p.frame);
        if (matByName.mat_xray_metal) matByName.mat_xray_metal.color.set(p.metal);
        if (matByName.mat_xray_roller) matByName.mat_xray_roller.color.set(p.roller);
        if (matByName.mat_xray_hazard) matByName.mat_xray_hazard.color.set(p.hazard);
        if (matByName.mat_xray_tray) matByName.mat_xray_tray.color.set(p.tray);
        if (matByName.mat_xray_beacon) {
            matByName.mat_xray_beacon.color.set(g);
            setDayEmissive(matByName.mat_xray_beacon, g, 0.35);
            setNightEmissive(matByName.mat_xray_beacon, g, 1.55);
        }
    });

    // ---- 1. Central X-Ray Tunnel Base Cabinet & Leveling Feet ----
    const tunnelGroup = markNamedPart(makeOffsetGroup(animGroup, 'xray_tunnel_assembly', { pos: [0, 0, 0] }));

    const cabBase = markNamedPart(makeMesh(
        'xray_generator_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, L.cabH, L.tunnelD, 0.035 * S, 2, smooth)),
        matBody
    ));
    cabBase.position.set(0, L.footH + L.cabH * 0.5, 0);
    tunnelGroup.add(cabBase);

    const plinthSkirt = makeMesh(
        'xray_cabinet_plinth',
        makeRoundedBox(L.tunnelW - 0.06 * S, 0.06 * S, L.tunnelD - 0.06 * S, 0.015 * S, 1, 2.5),
        matFrame
    );
    plinthSkirt.position.set(0, L.footH + 0.02 * S, 0);
    tunnelGroup.add(plinthSkirt);

    const footPadGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0.024 * S, L.footH + 0.02 * S], [0, L.footH + 0.02 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`xray_cab_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matFrame);
            foot.position.set(sx * (L.tunnelW * 0.40), 0, sz * (L.tunnelD * 0.38));
            tunnelGroup.add(foot);
        }
    }

    // Front & rear recessed service panels on generator cabinet
    const frontServicePanel = makeMesh(
        'xray_front_service_panel',
        makeRecessedPanel(0.68 * S, 0.36 * S, 0.04 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    frontServicePanel.position.set(0, L.footH + L.cabH * 0.50, L.tunnelD * 0.5 + 0.012 * S);
    tunnelGroup.add(frontServicePanel);

    const rearServicePanel = makeMesh(
        'xray_rear_service_panel',
        makeRecessedPanel(0.74 * S, 0.38 * S, 0.04 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearServicePanel.position.set(0, L.footH + L.cabH * 0.50, -L.tunnelD * 0.5 - 0.012 * S);
    tunnelGroup.add(rearServicePanel);

    // Rear cooling louvers inside rear service bay
    const louverGeo = makeRoundedBox(0.56 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`xray_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.footH + 0.16 * S + i * 0.055 * S, -L.tunnelD * 0.5 - 0.018 * S);
        tunnelGroup.add(louver);
    }
    louverGeo.dispose();

    // ---- 2. Hollow Lead-Shielded Scanner Tunnel Walls & Roof Hood ----
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, L.tunnelOpenH + 0.04 * S, L.tunnelWallThick, 0.025 * S, 2, smooth));
    const wallFront = markNamedPart(makeMesh('xray_tunnel_wall_front', sideWallGeo, matBody));
    wallFront.position.set(0, L.beltY + L.tunnelOpenH * 0.5 - 0.01 * S, (L.tunnelOpenD + L.tunnelWallThick) * 0.5);
    const wallRear = markNamedPart(makeMesh('xray_tunnel_wall_rear', sideWallGeo, matBody));
    wallRear.position.set(0, L.beltY + L.tunnelOpenH * 0.5 - 0.01 * S, -(L.tunnelOpenD + L.tunnelWallThick) * 0.5);
    tunnelGroup.add(wallFront, wallRear);

    const tunnelRoof = markNamedPart(makeMesh(
        'xray_tunnel_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW + 0.02 * S, L.tunnelRoofH, L.tunnelD + 0.02 * S, 0.045 * S, 2, smooth)),
        matBody
    ));
    tunnelRoof.position.set(0, L.beltY + L.tunnelOpenH + L.tunnelRoofH * 0.5 - 0.01 * S, 0);
    tunnelGroup.add(tunnelRoof);

    // Top emitter housing cap & heat-sink cooling fins (top-down & back-3/4 detail)
    const emitterCap = markNamedPart(makeMesh(
        'xray_emitter_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.11 * S, 0.62 * S, 0.028 * S, 2, smooth)),
        matFrame
    ));
    emitterCap.position.set(0, L.tunnelTopY + 0.042 * S, 0);
    tunnelGroup.add(emitterCap);

    const topFinGeo = makeRoundedBox(0.64 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const fin = makeMesh(`xray_top_fin_${i + 3}`, topFinGeo, matMetal);
        fin.position.set(0, L.tunnelTopY + 0.102 * S, i * 0.105 * S);
        tunnelGroup.add(fin);
    }
    topFinGeo.dispose();

    // Portal entry/exit frame collars & leaded vinyl radiation curtains
    const portalArchTopGeo = makeRoundedBox(0.065 * S, 0.075 * S, L.tunnelOpenD + 0.16 * S, 0.014 * S, 1, 2.5);
    const portalPillarGeo = makeRoundedBox(0.065 * S, L.tunnelOpenH + 0.04 * S, 0.075 * S, 0.014 * S, 1, 2.5);
    const stripCount = 7;
    const stripW = (L.tunnelOpenD - 0.04 * S) / stripCount;
    const stripGeo = makeRoundedBox(0.016 * S, L.tunnelOpenH - 0.06 * S, stripW * 0.90, 0.004 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'infeed' : 'outfeed';
        const px = sgn * (L.tunnelW * 0.5 + 0.018 * S);

        const archTop = makeMesh(`xray_portal_lintel_${sideTag}`, portalArchTopGeo, matHazard);
        archTop.position.set(px, L.beltY + L.tunnelOpenH + 0.01 * S, 0);
        tunnelGroup.add(archTop);

        for (const sz of [-1, 1]) {
            const pillar = makeMesh(`xray_portal_pillar_${sideTag}_${sz > 0 ? 'f' : 'b'}`, portalPillarGeo, matFrame);
            pillar.position.set(px, L.beltY + L.tunnelOpenH * 0.5 - 0.01 * S, sz * (L.tunnelOpenD * 0.5 + 0.04 * S));
            tunnelGroup.add(pillar);
        }

        // Curtain header rail + hanging lead vinyl strips
        for (let k = 0; k < stripCount; k++) {
            const zPos = -L.tunnelOpenD * 0.5 + 0.02 * S + stripW * (k + 0.5);
            const strip = makeMesh(`xray_curtain_${sideTag}_${k + 1}`, stripGeo, matCurtain);
            strip.position.set(sgn * (L.tunnelW * 0.5 - 0.025 * S), L.beltY + L.tunnelOpenH * 0.5 + 0.01 * S, zPos);
            strip.rotation.z = sgn * (k % 2 === 0 ? 0.04 : -0.03);
            tunnelGroup.add(strip);
        }
    }
    portalArchTopGeo.dispose();
    portalPillarGeo.dispose();
    stripGeo.dispose();

    // Twin X-Ray Active status beacons on top corners
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.038 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
    for (const sx of [-1, 1]) {
        const bx = sx * 0.40 * S;
        const bz = 0.28 * S;
        const bBase = makeMesh(`xray_beacon_base_${sx > 0 ? 'r' : 'l'}`, beaconBaseGeo, matFrame);
        bBase.position.set(bx, L.tunnelTopY + 0.01 * S, bz);
        const bDome = makeMesh(`xray_beacon_lamp_${sx > 0 ? 'r' : 'l'}`, beaconDomeGeo, sx > 0 ? matBeacon : matAlertRed, false);
        bDome.position.set(bx, L.tunnelTopY + 0.075 * S, bz);
        tunnelGroup.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // Front & rear X-Ray radiation caution stencil decals
    const matCautionDecal = makeCanvasDecal('mat_xray_caution_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1A1E24';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        // Radiation trefoil symbol on left
        const cx = w * 0.20;
        const cy = h * 0.50;
        ctx2d.fillStyle = '#1A1E24';
        for (let a = 0; a < 3; a++) {
            const ang = (a * 120 - 90) * Math.PI / 180;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, h * 0.34, ang - 0.48, ang + 0.48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2B705';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, h * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, h * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION: X-RAY', w * 0.36, h * 0.38, w * 0.58);
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('KEEP HANDS CLEAR', w * 0.36, h * 0.68, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.38 });

    mountSurfaceDecal('xray_caution_front', tunnelRoof, matCautionDecal, [0.56 * S, 0.14 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: tunnelGroup
    });
    mountSurfaceDecal('xray_caution_rear', tunnelRoof, matCautionDecal, [0.56 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: tunnelGroup
    });

    // ---- 3. Conveyor Belt Bed, Side Rails, Legs & Rotating Drive Rollers ----
    const beltCore = markNamedPart(makeMesh(
        'xray_conveyor_belt',
        makeRoundedBox(L.beltLen - 0.10 * S, L.beltThick, L.beltW, 0.018 * S, 2, 2.6),
        matBelt
    ));
    beltCore.position.set(0, L.beltY - L.beltThick * 0.5, 0);
    animGroup.add(beltCore);

    // Subtle transverse conveyor belt cleats
    const cleatCount = Math.max(8, Math.round(beltLength * 4));
    const cleatGeo = makeRoundedBox(0.016 * S, 0.010 * S, L.beltW - 0.06 * S, 0.003 * S, 1, 2.4);
    for (let c = 0; c < cleatCount; c++) {
        const cx = -L.halfBeltLen + 0.16 * S + (c / (cleatCount - 1)) * (L.beltLen - 0.32 * S);
        if (Math.abs(cx) < L.tunnelW * 0.44) continue;
        const cleat = makeMesh(`xray_belt_cleat_${c + 1}`, cleatGeo, matFrame);
        cleat.position.set(cx, L.beltY + 0.002 * S, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Stainless steel side guard rails along full conveyor span
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltLen, L.railH, L.railThick, 0.012 * S, 2, 2.5));
    const railFront = markNamedPart(makeMesh('xray_conveyor_rail_front', railGeo, matMetal));
    railFront.position.set(0, L.beltY - 0.02 * S, (L.beltW + L.railThick) * 0.5);
    const railRear = markNamedPart(makeMesh('xray_conveyor_rail_rear', railGeo, matMetal));
    railRear.position.set(0, L.beltY - 0.02 * S, -(L.beltW + L.railThick) * 0.5);
    animGroup.add(railFront, railRear);

    // Conveyor support legs & cross-braces at infeed and outfeed ends
    const legSpanX = L.halfBeltLen - 0.22 * S;
    const legZ = L.beltW * 0.5 + L.railThick * 0.5;
    for (const sx of [-1, 1]) {
        const endTag = sx < 0 ? 'infeed' : 'outfeed';
        const lx = sx * legSpanX;
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `xray_leg_${endTag}_${sideTag}`,
                [lx, L.footH, sz * legZ],
                [lx, L.beltY - 0.04 * S, sz * legZ],
                L.rLeg,
                matFrame,
                { embed: 0.02 * S, parent: animGroup }
            );
            const legFoot = makeMesh(`xray_leg_foot_${endTag}_${sideTag}`, footPadGeo, matFrame);
            legFoot.position.set(lx, 0, sz * legZ);
            animGroup.add(legFoot);
        }
        // Horizontal cross-bar between front and rear legs
        makeStrutBetween(
            `xray_leg_cross_${endTag}`,
            [lx, L.beltY * 0.34, -legZ],
            [lx, L.beltY * 0.34, legZ],
            0.022 * S,
            matMetal,
            { embed: 0.015 * S, parent: animGroup }
        );
        // Diagonal brace into central cabinet
        makeStrutBetween(
            `xray_leg_brace_${endTag}`,
            [lx, L.beltY * 0.34, 0],
            [sx * (L.tunnelW * 0.46), L.beltY * 0.72, 0],
            0.020 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    // ---- 4. Rotary Mechanism Pivots (Drive Roller + Gear + Infeed Roller) ----
    const rollerGeo = makeLatheProfile([
        [0, -(L.beltW * 0.5 + 0.02 * S)],
        [L.rRoller, -(L.beltW * 0.5 + 0.02 * S)],
        [L.rRoller, (L.beltW * 0.5 + 0.02 * S)],
        [0, (L.beltW * 0.5 + 0.02 * S)]
    ], 16);
    rollerGeo.rotateX(Math.PI * 0.5);

    const axleCapGeo = makeLatheProfile([
        [0, -(L.beltW * 0.5 + 0.075 * S)],
        [0.022 * S, -(L.beltW * 0.5 + 0.075 * S)],
        [0.022 * S, (L.beltW * 0.5 + 0.075 * S)],
        [0, (L.beltW * 0.5 + 0.075 * S)]
    ], 10);
    axleCapGeo.rotateX(Math.PI * 0.5);

    // Outfeed drive roller + brass sprocket gear (`gear_pivot`)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.halfBeltLen - 0.05 * S, L.beltY - L.beltThick * 0.5, 0], {
        role: 'conveyor_drive',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    gearPivot.add(markNamedPart(makeMesh('xray_drive_roller', rollerGeo, matRoller)));
    gearPivot.add(makeMesh('xray_drive_axle', axleCapGeo, matFrame));

    const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const driveGear = markNamedPart(makeMesh('xray_drive_sprocket', driveGearGeo, matRoller));
    driveGear.position.set(0, 0, L.beltW * 0.5 + 0.052 * S);
    gearPivot.add(driveGear);
    driveGearGeo.dispose();

    // Infeed idler roller (`rotor_pivot`)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-(L.halfBeltLen - 0.05 * S), L.beltY - L.beltThick * 0.5, 0], {
        role: 'conveyor_idler',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivot.add(markNamedPart(makeMesh('xray_idler_roller', rollerGeo, matRoller)));
    rotorPivot.add(makeMesh('xray_idler_axle', axleCapGeo, matFrame));

    rollerGeo.dispose();
    axleCapGeo.dispose();

    // Emergency Stop button pod on front rail near tunnel exit
    const eStopBox = makeMesh('xray_estop_box', makeRoundedBox(0.11 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.5), matHazard);
    eStopBox.position.set(L.tunnelW * 0.5 + 0.14 * S, L.beltY - 0.01 * S, L.beltW * 0.5 + L.railThick + 0.032 * S);
    const eStopBtn = makeMesh('xray_estop_button', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.028 * S], [0, 0.032 * S]], 12), matAlertRed);
    eStopBtn.rotation.x = Math.PI * 0.5;
    eStopBtn.position.set(L.tunnelW * 0.5 + 0.14 * S, L.beltY - 0.01 * S, L.beltW * 0.5 + L.railThick + 0.072 * S);
    animGroup.add(eStopBox, eStopBtn);

    // ---- 5. Optional Operator Monitor Station & X-Ray Scan Display (Hero Asymmetry) ----
    let monitorGroup = null;
    if (hasMonitorStation) {
        const monPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [-0.26 * S, L.tunnelTopY + 0.01 * S, L.tunnelD * 0.5 - 0.06 * S], {
            role: 'monitor_swivel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-45, 45] }
        }));
        monitorGroup = makeOffsetGroup(monPivot, 'xray_monitor_offset', { rot: [0, 0.22, 0] });

        const mast = makeMesh('xray_monitor_mast', makeLatheProfile([
            [0, -0.02 * S], [0.055 * S, -0.02 * S], [0.055 * S, 0.03 * S], [0.030 * S, 0.045 * S], [0.028 * S, 0.34 * S], [0, 0.34 * S]
        ], 12), matFrame);
        monitorGroup.add(mast);

        const monHousing = markNamedPart(makeMesh(
            'xray_monitor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.075 * S, 0.018 * S, 2, 2.5)),
            matFrame
        ));
        monHousing.position.set(0, 0.34 * S, 0.045 * S);
        monHousing.rotation.x = -0.10;
        monitorGroup.add(monHousing);

        // False-color airport X-ray baggage scan screen decal
        const matScreenDecal = makeCanvasDecal('mat_xray_screen_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1622';
            ctx2d.fillRect(0, 0, w, h);
            // Subtle telemetry grid
            ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.16)';
            ctx2d.lineWidth = 2;
            for (let gx = 48; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 46); ctx2d.lineTo(gx, h - 42); ctx2d.stroke();
            }
            for (let gy = 48; gy < h - 42; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
            }
            // Top HUD bar
            ctx2d.fillStyle = '#12263A';
            ctx2d.fillRect(0, 0, w, 46);
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('X-RAY DUAL-ENERGY', 18, 24, 280);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('CLEAR', w - 18, 24, 140);

            // False-color suitcase silhouette (orange = organic, green = plastic, blue = metal)
            ctx2d.fillStyle = 'rgba(255, 158, 44, 0.85)';
            ctx2d.fillRect(w * 0.18, h * 0.28, w * 0.64, h * 0.46);
            ctx2d.strokeStyle = '#FF6D00';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(w * 0.18, h * 0.28, w * 0.64, h * 0.46);
            // Blue metallic laptop & frame inside suitcase
            ctx2d.fillStyle = 'rgba(0, 145, 255, 0.92)';
            ctx2d.fillRect(w * 0.26, h * 0.36, w * 0.26, h * 0.28);
            // Green dense toiletry bottle
            ctx2d.fillStyle = 'rgba(63, 185, 80, 0.90)';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.68, h * 0.50, 44, 0, Math.PI * 2);
            ctx2d.fill();
            // Bottom status strip
            ctx2d.fillStyle = '#12263A';
            ctx2d.fillRect(0, h - 42, w, 42);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 18px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('BELT: 0.22 m/s   KV: 160', 18, h - 20, w - 36);
        }, {
            width: 512, height: 340, transparent: false, roughness: 0.18,
            dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.45,
            nightEmissive: '#8FD3F4', nightEmissiveIntensity: 1.15
        });

        mountSurfaceDecal('xray_monitor_screen', monHousing, matScreenDecal, [0.49 * S, 0.31 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.004 * S, parent: monitorGroup
        });

        const screenGlass = makeMesh('xray_monitor_glass', makeRoundedBox(0.50 * S, 0.32 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlass, false);
        screenGlass.position.set(0, 0.34 * S, 0.088 * S);
        screenGlass.rotation.x = -0.10;
        monitorGroup.add(screenGlass);

        // Side operator keyboard desk cantilevered on front-left of cabinet
        const deskDeck = markNamedPart(makeMesh(
            'xray_operator_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.065 * S, 0.26 * S, 0.016 * S, 2, 2.5)),
            matFrame
        ));
        deskDeck.position.set(-0.26 * S, L.beltY + 0.16 * S, L.tunnelD * 0.5 + 0.12 * S);
        deskDeck.rotation.x = 0.24;
        animGroup.add(deskDeck);

        makeStrutBetween(
            'xray_console_bracket',
            [-0.26 * S, L.beltY - 0.02 * S, L.tunnelD * 0.5 - 0.02 * S],
            [-0.26 * S, L.beltY + 0.14 * S, L.tunnelD * 0.5 + 0.11 * S],
            0.024 * S,
            matMetal,
            { embed: 0.02 * S, parent: animGroup }
        );

        const keyPad = makeMesh('xray_console_keypad', makeRoundedBox(0.32 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.4), matMetal);
        keyPad.position.set(-0.26 * S, L.beltY + 0.195 * S, L.tunnelD * 0.5 + 0.125 * S);
        keyPad.rotation.x = 0.24;
        animGroup.add(keyPad);
    }

    // ---- 6. Optional Security Trays & Carry-On Baggage on Belt ----
    if (hasSecurityTrays) {
        const trayBaseGeo = makeRoundedBox(0.48 * S, 0.085 * S, 0.38 * S, 0.018 * S, 2, 2.5);
        const trayRimGeo = makeRecessedPanel(0.48 * S, 0.095 * S, 0.38 * S, 0.032 * S, 0.065 * S, 0.010 * S, { upAxis: '+y' });

        // Infeed tray with carry-on suitcase
        const infeedX = -L.halfBeltLen * 0.66;
        const trayIn = markNamedPart(makeMesh('xray_tray_infeed', trayRimGeo, matTray));
        trayIn.position.set(infeedX, L.beltY + 0.044 * S, 0);
        animGroup.add(trayIn);

        const suitcase = markNamedPart(makeMesh(
            'xray_carryon_suitcase',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.20 * S, 0.28 * S, 0.032 * S, 2, 2.4)),
            matLuggage
        ));
        suitcase.position.set(infeedX, L.beltY + 0.135 * S, 0);
        animGroup.add(suitcase);

        const handleLoop = makeMesh('xray_suitcase_handle', makeRoundedBox(0.14 * S, 0.026 * S, 0.055 * S, 0.008 * S, 1, 2.4), matFrame);
        handleLoop.position.set(infeedX + 0.18 * S, L.beltY + 0.14 * S, 0);
        animGroup.add(handleLoop);

        // Outfeed tray with sleek laptop slab
        const outfeedX = L.halfBeltLen * 0.66;
        const trayOut = markNamedPart(makeMesh('xray_tray_outfeed', trayRimGeo, matTray));
        trayOut.position.set(outfeedX, L.beltY + 0.044 * S, 0.02 * S);
        trayOut.rotation.y = -0.06;
        animGroup.add(trayOut);

        const laptop = makeMesh('xray_tray_laptop', makeRoundedBox(0.30 * S, 0.024 * S, 0.21 * S, 0.006 * S, 1, 2.5), matMetal);
        laptop.position.set(outfeedX, L.beltY + 0.046 * S, 0.02 * S);
        laptop.rotation.y = -0.06;
        animGroup.add(laptop);

        trayBaseGeo.dispose();
        trayRimGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.halfBeltLen, L.beltY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('port_b', animGroup, [L.halfBeltLen, L.beltY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [-L.halfBeltLen * 0.66, L.beltY + 0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([cabBase, wallFront, wallRear, tunnelRoof, emitterCap], { name: 'col_xray_tunnel', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([beltCore, railFront, railRear], { name: 'col_conveyor_bed', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (monitorGroup) {
        addAutoCollider(monitorGroup, { name: 'col_operator_monitor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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