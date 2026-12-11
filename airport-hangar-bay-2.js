// Asset: airport_hangar_bay | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama (sliding hangar doors)
// Hollow vaulted aircraft bay, articulated prismatic doors, overhead crane & asymmetric ops annex

export const meta = {
    id: 'airport_hangar_bay',
    name: 'Airport Hangar Bay',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'aircraft_bay', 'sliding_doors', 'night_beacon'],
    sceneTags: ['airport', 'hangar', 'aviation', 'bay', 'landmark', 'architecture', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'tactical_slate', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doorOpen: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        bayDepthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasControlAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Commercial Aviation Hangar',
            values: { colorway: 'aviation_white', accentColor: '', doorOpen: 0.55, bayDepthRatio: 1.0, hasControlAnnex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Apron Shelter',
            values: { colorway: 'tactical_slate', accentColor: '', doorOpen: 0.15, bayDepthRatio: 0.85, hasControlAnnex: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Wide-Body Maintenance Bay',
            values: { colorway: 'aviation_white', accentColor: '', doorOpen: 0.85, bayDepthRatio: 1.15, hasControlAnnex: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Rescue Bay',
            values: { colorway: 'arctic_rescue', accentColor: '#00E5FF', doorOpen: 0.7, bayDepthRatio: 1.05, hasControlAnnex: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Tactical Hangar',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', doorOpen: 1.0, bayDepthRatio: 0.95, hasControlAnnex: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_fuel_tanker', 'airport_pushback_tug', 'airport_boarding_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'tactical_slate', 'arctic_rescue'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.55);
    const bayDepthRatio = clamp(options.bayDepthRatio, 0.85, 1.15, 1.0);
    const hasControlAnnex = options.hasControlAnnex !== undefined ? Boolean(options.hasControlAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, doorOpen, bayDepthRatio, hasControlAnnex, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aviation_white: {
            cladding: '#E6ECEF',
            roof: '#C2CDD6',
            steel: '#8A98A8',
            dark: '#363E4A',
            concrete: '#6D747E',
            stripe: '#2F6FD6',
            safety: '#F2A922',
            glass: '#7CC6E8',
            glow: '#FF9E2C'
        },
        tactical_slate: {
            cladding: '#55606E',
            roof: '#3F4854',
            steel: '#94A0AD',
            dark: '#252B33',
            concrete: '#5E646C',
            stripe: '#D9822B',
            safety: '#E5A124',
            glass: '#68A4C2',
            glow: '#FF9E2C'
        },
        arctic_rescue: {
            cladding: '#EEF4F8',
            roof: '#CFDCE6',
            steel: '#9BAAB8',
            dark: '#2F3946',
            concrete: '#77818C',
            stripe: '#D9433B',
            safety: '#F4B62A',
            glass: '#86D2F0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const bayW = 20.0 * S;
    const bayD = 17.6 * S * bayDepthRatio;
    const wallT = 1.10 * S;
    const wallH = 10.6 * S;
    const archH = 5.4 * S;
    const apronH = 0.64 * S;
    const apronW = (hasControlAnnex ? 26.8 : 24.4) * S;
    const apronD = bayD + 5.2 * S;
    const doorClearW = bayW - wallT * 2 - 1.6 * S;
    const doorLeafW = doorClearW * 0.5 + 0.14 * S;
    const doorH = wallH - 1.15 * S;
    const doorSlideMax = doorLeafW * 0.88;
    const roofCrownY = apronH + wallH + archH;
    const mastH = 8.4 * S;

    const L = strictLayout({
        S,
        bayW,
        bayD,
        wallT,
        wallH,
        archH,
        apronH,
        apronW,
        apronD,
        floorTopY: apronH + 0.06 * S,
        doorClearW,
        doorLeafW,
        doorH,
        doorT: 0.42 * S,
        doorSlideMax,
        roofThick: 0.72 * S,
        roofCrownY,
        mastH,
        annexW: 4.2 * S,
        annexD: 8.4 * S,
        annexH: 7.4 * S,
        hasControlAnnex: hasControlAnnex ? 1 : 0,
        doorOpen
    });

    const matConcrete = makeMat('mat_hg_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matCladding = makeMat('mat_hg_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_hg_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.50, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_hg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_hg_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.54, metalness: 0.28
    });
    const matStripe = makeMat('mat_hg_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.42, metalness: 0.10
    });
    const matSafety = makeMat('mat_hg_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.38, metalness: 0.12
    });
    const matGlass = makeMat('mat_hg_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.62, depthWrite: false,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.06, nightEmissive: '#FFD27D', nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_hg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const g = rHex(applied.accentColor, p.glow);
        const st = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_hg_cladding) matByName.mat_hg_cladding.color.set(p.cladding);
        if (matByName.mat_hg_roof) matByName.mat_hg_roof.color.set(p.roof);
        if (matByName.mat_hg_steel) matByName.mat_hg_steel.color.set(p.steel);
        if (matByName.mat_hg_dark) matByName.mat_hg_dark.color.set(p.dark);
        if (matByName.mat_hg_concrete) matByName.mat_hg_concrete.color.set(p.concrete);
        if (matByName.mat_hg_stripe) matByName.mat_hg_stripe.color.set(st);
        if (matByName.mat_hg_safety) matByName.mat_hg_safety.color.set(p.safety);
        if (matByName.mat_hg_glass) {
            matByName.mat_hg_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_hg_glass, p.glass, 0.06);
            setNightEmissive(matByName.mat_hg_glass, '#FFD27D', 0.55);
        }
        if (matByName.mat_hg_beacon) {
            matByName.mat_hg_beacon.color.set(g);
            setDayEmissive(matByName.mat_hg_beacon, g, 0.32);
            setNightEmissive(matByName.mat_hg_beacon, g, 1.65);
        }
    });

    const annexShiftX = hasControlAnnex ? 1.2 * S : 0;

    // 1. Apron Plinth, Curb & Interior Epoxy Floor
    const apronCurb = markNamedPart(makeMesh(
        'hangar_apron_curb',
        makeRoundedBox(L.apronW + 0.72 * S, 0.30 * S, L.apronD + 0.72 * S, 0.08 * S, 1, 2.4),
        matDark
    ));
    apronCurb.position.set(annexShiftX, 0.15 * S, 0.35 * S);
    animGroup.add(apronCurb);

    const apronPlinth = markNamedPart(makeMesh(
        'hangar_apron_plinth',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 2, 2.45),
        matConcrete
    ));
    apronPlinth.position.set(annexShiftX, L.apronH * 0.5, 0.35 * S);
    animGroup.add(apronPlinth);

    const bayFloor = markNamedPart(makeMesh(
        'hangar_bay_floor',
        makeRoundedBox(L.bayW - L.wallT * 1.6, 0.12 * S, L.bayD - 0.5 * S, 0.04 * S, 1, 2.4),
        matDark
    ));
    bayFloor.position.set(0, L.apronH + 0.01 * S, -0.05 * S);
    animGroup.add(bayFloor);

    const matTaxiDecal = makeCanvasDecal('mat_hg_taxi_lines', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2A922';
        ctx2d.fillRect(w * 0.46, 0, w * 0.08, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(w * 0.44, 0, w * 0.02, h);
        ctx2d.fillRect(w * 0.54, 0, w * 0.02, h);
        ctx2d.strokeStyle = '#F2A922';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#F2A922';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.78, w * 0.72);
    }, { width: 512, height: 512 });
    mountSurfaceDecal('hangar_taxi_marking', bayFloor, matTaxiDecal, [L.doorClearW * 0.52, L.bayD * 0.72], {
        face: '+y', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // 2. Side Walls, Rear Wall & Front Portal Header (True Hollow Bay)
    const wallSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, L.bayD, 0.10 * S, 2, 2.45));
    const wallL = markNamedPart(makeMesh('hangar_wall_l', wallSideGeo, matCladding));
    wallL.position.set(L.bayW * 0.5 - L.wallT * 0.5, L.apronH + L.wallH * 0.5 - 0.04 * S, 0);
    const wallR = markNamedPart(makeMesh('hangar_wall_r', wallSideGeo, matCladding));
    wallR.position.set(-(L.bayW * 0.5 - L.wallT * 0.5), L.apronH + L.wallH * 0.5 - 0.04 * S, 0);
    animGroup.add(wallL, wallR);
    wallSideGeo.dispose();

    const rearWall = markNamedPart(makeMesh(
        'hangar_wall_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - L.wallT * 0.4, L.wallH + L.archH * 0.16, L.wallT, 0.10 * S, 2, 2.45)),
        matCladding
    ));
    rearWall.position.set(0, L.apronH + (L.wallH + L.archH * 0.16) * 0.5 - 0.04 * S, -L.bayD * 0.5 + L.wallT * 0.5);
    animGroup.add(rearWall);

    // Rear arch gable infill matching vault contour
    const gablePts = [];
    const archSegs = 12;
    const gableHalfW = L.bayW * 0.5 - L.wallT * 0.55;
    gablePts.push([-gableHalfW, 0]);
    gablePts.push([gableHalfW, 0]);
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        gablePts.push([Math.cos(ang) * gableHalfW, Math.sin(ang) * (L.archH - 0.25 * S)]);
    }
    const rearGableGeo = makeBeveledExtrude(gablePts, L.wallT * 0.88, 0.06 * S, { axis: 'z', bevelSegments: 2 });
    const rearGable = markNamedPart(makeMesh('hangar_rear_gable', rearGableGeo, matCladding));
    rearGable.position.set(0, L.apronH + L.wallH - 0.12 * S, -L.bayD * 0.5 + L.wallT * 0.5);
    animGroup.add(rearGable);
    rearGableGeo.dispose();

    // Front cheek piers + cantilevered header fascia
    const cheekW = (L.bayW - L.doorClearW) * 0.5;
    const cheekGeo = makeRoundedBox(cheekW, L.wallH, L.wallT * 1.12, 0.09 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`hangar_front_pier_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel));
        cheek.position.set(sx * (L.bayW * 0.5 - cheekW * 0.5), L.apronH + L.wallH * 0.5 - 0.04 * S, L.bayD * 0.5 - L.wallT * 0.45);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const frontHeader = markNamedPart(makeMesh(
        'hangar_front_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.65 * S, 1.55 * S, 1.45 * S, 0.10 * S, 2, 2.45)),
        matDark
    ));
    frontHeader.position.set(0, L.apronH + L.wallH - 0.58 * S, L.bayD * 0.5 + 0.08 * S);
    animGroup.add(frontHeader);

    const frontAccentBand = makeMesh(
        'hangar_front_stripe',
        makeRoundedBox(L.bayW + 0.82 * S, 0.42 * S, 1.52 * S, 0.06 * S, 1, 2.4),
        matStripe
    );
    frontAccentBand.position.set(0, L.apronH + L.wallH + 0.16 * S, L.bayD * 0.5 + 0.10 * S);
    animGroup.add(frontAccentBand);

    // Front gable sign fascia above portal
    const frontGableGeo = makeBeveledExtrude(gablePts, 0.72 * S, 0.06 * S, { axis: 'z', bevelSegments: 2 });
    const frontGable = markNamedPart(makeMesh('hangar_front_gable', frontGableGeo, matCladding));
    frontGable.position.set(0, L.apronH + L.wallH + 0.08 * S, L.bayD * 0.5 - 0.25 * S);
    animGroup.add(frontGable);
    frontGableGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_hg_signboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.safety;
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HANGAR 04 // BAY A', w * 0.5, h * 0.64, w - 48);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('hangar_fascia_sign', frontHeader, matSignDecal, [7.6 * S, 1.05 * S], {
        face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 3. Arched Barrel-Vault Roof Shell & Structural Exterior Ribs
    const vaultPts = [];
    const outerRx = L.bayW * 0.5 + 0.36 * S;
    const outerRy = L.archH + 0.20 * S;
    const innerRx = outerRx - L.roofThick;
    const innerRy = outerRy - L.roofThick;
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        vaultPts.push([Math.cos(ang) * outerRx, Math.sin(ang) * outerRy]);
    }
    for (let i = 14; i >= 0; i--) {
        const ang = (i / 14) * Math.PI;
        vaultPts.push([Math.cos(ang) * innerRx, Math.sin(ang) * innerRy]);
    }
    const vaultGeo = makeBeveledExtrude(vaultPts, L.bayD + 0.90 * S, 0.08 * S, { axis: 'z', bevelSegments: 2 });
    const vaultRoof = markNamedPart(makeMesh('hangar_vault_roof', vaultGeo, matRoof));
    vaultRoof.position.set(0, L.apronH + L.wallH - 0.10 * S, 0);
    animGroup.add(vaultRoof);
    vaultGeo.dispose();

    const ribPts = [];
    const ribOutRx = outerRx + 0.34 * S;
    const ribOutRy = outerRy + 0.34 * S;
    for (let i = 0; i <= 12; i++) {
        const ang = (i / 12) * Math.PI;
        ribPts.push([Math.cos(ang) * ribOutRx, Math.sin(ang) * ribOutRy]);
    }
    for (let i = 12; i >= 0; i--) {
        const ang = (i / 12) * Math.PI;
        ribPts.push([Math.cos(ang) * (outerRx - 0.14 * S), Math.sin(ang) * (outerRy - 0.14 * S)]);
    }
    const roofRibGeo = makeBeveledExtrude(ribPts, 0.52 * S, 0.05 * S, { axis: 'z', bevelSegments: 1 });
    for (let ri = 0; ri < 5; ri++) {
        const rz = -L.bayD * 0.44 + (ri / 4) * (L.bayD * 0.88);
        const rib = makeMesh(`hangar_roof_rib_${ri + 1}`, roofRibGeo, matSteel);
        rib.position.set(0, L.apronH + L.wallH - 0.10 * S, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    // Crown skylight monitor ridge along top of vault
    const ridgeMonitor = markNamedPart(makeMesh(
        'hangar_roof_skylight',
        makeRoundedBox(2.4 * S, 0.65 * S, L.bayD * 0.72, 0.08 * S, 1, 2.4),
        matGlass,
        false
    ));
    ridgeMonitor.position.set(0, L.roofCrownY + 0.14 * S, -0.4 * S);
    animGroup.add(ridgeMonitor);

    // Exterior side buttress columns & clerestory windows
    const buttressGeo = makeRoundedBox(0.56 * S, L.wallH + 0.15 * S, 0.64 * S, 0.07 * S, 1, 2.4);
    const sideWinGeo = makeRecessedPanel(0.32 * S, 1.55 * S, 3.2 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '+x' });
    const sideWinGeoR = makeRecessedPanel(0.32 * S, 1.55 * S, 3.2 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '-x' });
    const sideGlassGeo = makeRoundedBox(0.08 * S, 1.24 * S, 2.86 * S, 0.02 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        for (let bi = 0; bi < 5; bi++) {
            const bz = -L.bayD * 0.44 + (bi / 4) * (L.bayD * 0.88);
            const col = makeMesh(`hangar_buttress_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, buttressGeo, matSteel);
            col.position.set(sx * (L.bayW * 0.5 + 0.18 * S), L.apronH + L.wallH * 0.5 - 0.04 * S, bz);
            animGroup.add(col);
        }
        for (let wi = 0; wi < 3; wi++) {
            const wz = -L.bayD * 0.28 + wi * (L.bayD * 0.28);
            const winFrame = makeMesh(`hangar_clerestory_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, sx > 0 ? sideWinGeo : sideWinGeoR, matDark);
            winFrame.position.set(sx * (L.bayW * 0.5 + 0.08 * S), L.apronH + L.wallH * 0.72, wz);
            animGroup.add(winFrame);
            const winGlass = makeMesh(`hangar_clerestory_glass_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, sideGlassGeo, matGlass, false);
            winGlass.position.set(sx * (L.bayW * 0.5 + 0.10 * S), L.apronH + L.wallH * 0.72, wz);
            animGroup.add(winGlass);
        }
    }
    buttressGeo.dispose();
    sideWinGeo.dispose();
    sideWinGeoR.dispose();
    sideGlassGeo.dispose();

    // 4. Exterior Sliding Door Track Beams & Articulated Prismatic Doors
    const trackLen = L.bayW + L.doorSlideMax * 0.72;
    const upperTrack = markNamedPart(makeMesh(
        'hangar_door_upper_track',
        makeRoundedBox(trackLen, 0.48 * S, 0.88 * S, 0.06 * S, 1, 2.4),
        matSteel
    ));
    upperTrack.position.set(0, L.apronH + L.doorH + 0.26 * S, L.bayD * 0.5 + 0.24 * S);
    animGroup.add(upperTrack);

    const lowerTrack = makeMesh(
        'hangar_door_lower_rail',
        makeRoundedBox(trackLen, 0.14 * S, 0.52 * S, 0.03 * S, 1, 2.4),
        matSteel
    );
    lowerTrack.position.set(0, L.apronH + 0.05 * S, L.bayD * 0.5 + 0.22 * S);
    animGroup.add(lowerTrack);

    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorH, L.doorT, 0.07 * S, 2, 2.45));
    const doorWinGeo = makeRecessedPanel(L.doorLeafW * 0.74, 1.35 * S, 0.24 * S, 0.16 * S, 0.14 * S, 0.03 * S);
    const doorGlassGeo = makeRoundedBox(L.doorLeafW * 0.68, 1.02 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    const doorRibGeo = makeRoundedBox(0.24 * S, L.doorH - 0.36 * S, L.doorT + 0.14 * S, 0.04 * S, 1, 2.4);
    const doorShoeGeo = makeRoundedBox(0.85 * S, 0.36 * S, L.doorT + 0.24 * S, 0.05 * S, 1, 2.4);
    const doorStripeGeo = makeRoundedBox(0.42 * S, L.doorH - 0.32 * S, L.doorT + 0.08 * S, 0.03 * S, 1, 2.4);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const closedCenterX = sx * (L.doorLeafW * 0.5 - 0.06 * S);
        const doorPivot = mountPivotAtLocal(
            `door_${side}_pivot`,
            animGroup,
            [closedCenterX, L.apronH + L.doorH * 0.5 + 0.08 * S, L.bayD * 0.5 + 0.22 * S],
            {
                role: 'hangar_door_slide',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: sx > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
                defaultOpenRatio: doorOpen
            }
        );
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, [0, 0, 0], [sx * L.doorSlideMax * doorOpen, 0, 0]);
        const doorMesh = markNamedPart(makeMesh(`hangar_door_${side}_leaf`, doorPanelGeo, matCladding));
        doorOffset.add(doorMesh);

        const dWin = makeMesh(`hangar_door_${side}_window_frame`, doorWinGeo, matDark);
        dWin.position.set(0, L.doorH * 0.22, L.doorT * 0.5 + 0.02 * S);
        doorOffset.add(dWin);

        const dGlass = makeMesh(`hangar_door_${side}_window_glass`, doorGlassGeo, matGlass, false);
        dGlass.position.set(0, L.doorH * 0.22, L.doorT * 0.5 + 0.05 * S);
        doorOffset.add(dGlass);

        for (const rOff of [-0.30, 0.30]) {
            const dRib = makeMesh(`hangar_door_${side}_stiffener_${rOff > 0 ? 'a' : 'b'}`, doorRibGeo, matSteel);
            dRib.position.set(rOff * L.doorLeafW, 0, 0);
            doorOffset.add(dRib);
        }

        const leadStripe = makeMesh(`hangar_door_${side}_hazard_edge`, doorStripeGeo, matSafety);
        leadStripe.position.set(-sx * (L.doorLeafW * 0.5 - 0.24 * S), 0, 0);
        doorOffset.add(leadStripe);

        const bogieShoe = makeMesh(`hangar_door_${side}_bogie`, doorShoeGeo, matDark);
        bogieShoe.position.set(0, -L.doorH * 0.5 + 0.14 * S, 0);
        doorOffset.add(bogieShoe);
    }
    doorPanelGeo.dispose();
    doorWinGeo.dispose();
    doorGlassGeo.dispose();
    doorRibGeo.dispose();
    doorShoeGeo.dispose();
    doorStripeGeo.dispose();

    // 5. Interior Overhead Bridge Crane, High-Bay Lights & Rear Maintenance Bench
    const craneGirder = markNamedPart(makeMesh(
        'hangar_overhead_crane',
        makeRoundedBox(L.bayW - L.wallT * 2.1, 0.85 * S, 0.95 * S, 0.08 * S, 1, 2.4),
        matSafety
    ));
    craneGirder.position.set(0, L.apronH + L.wallH - 0.65 * S, -1.2 * S);
    animGroup.add(craneGirder);

    const craneTrolley = makeMesh(
        'hangar_crane_trolley',
        makeRoundedBox(1.65 * S, 1.10 * S, 1.25 * S, 0.09 * S, 1, 2.4),
        matDark
    );
    craneTrolley.position.set(-2.4 * S, L.apronH + L.wallH - 1.28 * S, -1.2 * S);
    animGroup.add(craneTrolley);

    const lightBarGeo = makeRoundedBox(2.6 * S, 0.22 * S, 0.42 * S, 0.04 * S, 1, 2.4);
    for (const lx of [-4.2 * S, 4.2 * S]) {
        for (const lz of [-3.4 * S, 2.6 * S]) {
            const bar = makeMesh(`hangar_highbay_light_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, lightBarGeo, matGlow, false);
            bar.position.set(lx, L.apronH + L.wallH + 1.85 * S, lz);
            animGroup.add(bar);
        }
    }
    lightBarGeo.dispose();

    const rearBench = markNamedPart(makeMesh(
        'hangar_interior_workbench',
        makeRoundedBox(7.2 * S, 1.35 * S, 1.45 * S, 0.08 * S, 1, 2.4),
        matSteel
    ));
    rearBench.position.set(0, L.floorTopY + 0.65 * S, -L.bayD * 0.5 + L.wallT + 0.82 * S);
    animGroup.add(rearBench);

    // 6. Back-3/4 Industrial Details (Service Door, Exhaust Stacks, HVAC Louvers)
    const rearDoor = markNamedPart(makeMesh(
        'hangar_rear_service_door',
        makeRecessedPanel(2.2 * S, 3.0 * S, 0.56 * S, 0.24 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matDark
    ));
    rearDoor.position.set(-4.2 * S, L.apronH + 1.50 * S, -L.bayD * 0.5 - 0.16 * S);
    animGroup.add(rearDoor);

    const hvacGeo = makeRecessedPanel(2.8 * S, 2.2 * S, 0.92 * S, 0.22 * S, 0.24 * S, 0.05 * S, { upAxis: '-z' });
    for (const hx of [1.8 * S, 5.4 * S]) {
        const hvac = makeMesh(`hangar_rear_hvac_${hx > 3 * S ? 'outer' : 'inner'}`, hvacGeo, matSteel);
        hvac.position.set(hx, L.apronH + 1.25 * S, -L.bayD * 0.5 - 0.32 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    const rStack = 0.42 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [rStack * 1.25, 0], [rStack * 1.25, 0.55 * S], [rStack, 0.72 * S],
        [rStack, 7.6 * S], [rStack * 1.18, 7.85 * S], [rStack * 1.18, 8.2 * S], [0, 8.2 * S]
    ], 12);
    for (const sx of [-1.2 * S, 0.3 * S]) {
        const stack = makeMesh(`hangar_rear_exhaust_${sx > 0 ? 'l' : 'r'}`, stackGeo, matDark);
        stack.position.set(sx, L.apronH - 0.04 * S, -L.bayD * 0.5 - 0.56 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 7. Rooftop Aviation Radar & Beacon Spire (Brings Landmark Height to ~24.8m)
    const mastBaseY = L.roofCrownY - 0.06 * S;
    const mastPlinth = markNamedPart(makeMesh(
        'hangar_roof_mast_plinth',
        makeRoundedBox(3.4 * S, 1.35 * S, 3.0 * S, 0.12 * S, 2, 2.45, 0.88),
        matDark
    ));
    mastPlinth.position.set(0, mastBaseY + 0.65 * S, L.bayD * 0.28);
    animGroup.add(mastPlinth);

    const mastShaft = markNamedPart(makeMesh(
        'hangar_aviation_mast',
        bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, L.mastH, 1.15 * S, 0.10 * S, 2, 2.45, 0.42)),
        matSteel
    ));
    mastShaft.position.set(0, mastBaseY + 1.20 * S + L.mastH * 0.5, L.bayD * 0.28);
    animGroup.add(mastShaft);

    const mastCrossArm = makeMesh(
        'hangar_mast_crossarm',
        makeRoundedBox(3.6 * S, 0.32 * S, 0.32 * S, 0.05 * S, 1, 2.4),
        matSafety
    );
    const mastTopY = mastBaseY + 1.20 * S + L.mastH;
    mastCrossArm.position.set(0, mastTopY - 1.45 * S, L.bayD * 0.28);
    animGroup.add(mastCrossArm);

    const rRadar = 0.82 * S;
    const radarCap = markNamedPart(makeMesh(
        'hangar_roof_radome',
        makeLatheProfile([
            [0, 0], [rRadar * 0.72, 0], [rRadar, 0.42 * S], [rRadar * 0.94, 0.95 * S], [rRadar * 0.45, 1.38 * S], [0, 1.52 * S]
        ], 14),
        matCladding
    ));
    radarCap.position.set(0, mastTopY - 0.12 * S, L.bayD * 0.28);
    animGroup.add(radarCap);

    const rBeacon = 0.30 * S;
    const beaconGeo = new THREE.SphereGeometry(rBeacon, 10, 8);
    const topBeacon = markNamedPart(makeMesh('hangar_top_beacon', beaconGeo, matGlow, false));
    topBeacon.position.set(0, mastTopY + 1.58 * S, L.bayD * 0.28);
    animGroup.add(topBeacon);

    for (const bx of [-1.62 * S, 1.62 * S]) {
        const wingBeacon = makeMesh(`hangar_wing_beacon_${bx > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
        wingBeacon.position.set(bx, mastTopY - 1.22 * S, L.bayD * 0.28);
        animGroup.add(wingBeacon);
    }
    beaconGeo.dispose();

    // 8. Apron Safety Bollards (Clamped Safely on Apron)
    const bolGeo = makeRoundedBox(0.46 * S, 1.15 * S, 0.46 * S, 0.08 * S, 1, 2.4);
    for (const [bx, bz, tag] of [
        [-0.78, 0.82, 'fl'], [0.78, 0.82, 'fr'],
        [-0.84, -0.82, 'bl'], [0.84, -0.82, 'br']
    ]) {
        const bol = makeMesh(`hangar_apron_bollard_${tag}`, bolGeo, matSafety);
        placeOnPlinth(bol, apronPlinth, { xRatio: bx, zRatio: bz, margin: 0.45 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bolGeo.dispose();

    // 9. Hero Asymmetric Accent: Side Control & Ops Annex + Windsock + Apron Floodlights
    if (hasControlAnnex) {
        const annexX = L.bayW * 0.5 + L.annexW * 0.5 - 0.24 * S;
        const annexZ = 1.4 * S;

        const annexBody = markNamedPart(makeMesh(
            'hangar_ops_annex',
            bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.12 * S, 2, 2.45)),
            matCladding
        ));
        annexBody.position.set(annexX, L.apronH + L.annexH * 0.5 - 0.04 * S, annexZ);
        animGroup.add(annexBody);

        const annexBand = makeMesh(
            'hangar_annex_stripe',
            makeRoundedBox(L.annexW + 0.16 * S, 0.44 * S, L.annexD + 0.16 * S, 0.06 * S, 1, 2.4),
            matStripe
        );
        annexBand.position.set(annexX, L.apronH + L.annexH - 0.52 * S, annexZ);
        animGroup.add(annexBand);

        const obsCab = markNamedPart(makeMesh(
            'hangar_annex_obs_cab',
            makeRoundedBox(L.annexW * 0.92, 2.35 * S, L.annexD * 0.62, 0.10 * S, 2, 2.45, 1.08),
            matGlass,
            false
        ));
        obsCab.position.set(annexX + 0.08 * S, L.apronH + L.annexH + 1.12 * S, annexZ + 0.85 * S);
        animGroup.add(obsCab);

        const obsRoof = makeMesh(
            'hangar_annex_obs_roof',
            makeRoundedBox(L.annexW * 1.08, 0.42 * S, L.annexD * 0.72, 0.08 * S, 1, 2.4),
            matDark
        );
        obsRoof.position.set(annexX + 0.08 * S, L.apronH + L.annexH + 2.42 * S, annexZ + 0.85 * S);
        animGroup.add(obsRoof);

        const annexDoor = makeMesh(
            'hangar_annex_entry',
            makeRecessedPanel(1.55 * S, 2.45 * S, 0.45 * S, 0.18 * S, 0.24 * S, 0.04 * S),
            matDark
        );
        annexDoor.position.set(annexX, L.apronH + 1.22 * S, annexZ + L.annexD * 0.5 + 0.04 * S);
        animGroup.add(annexDoor);

        const acUnit = makeMesh(
            'hangar_annex_ac_unit',
            makeRoundedBox(1.85 * S, 1.10 * S, 1.65 * S, 0.08 * S, 1, 2.4),
            matSteel
        );
        acUnit.position.set(annexX, L.apronH + L.annexH + 0.52 * S, annexZ - 2.6 * S);
        animGroup.add(acUnit);

        // Rooftop aviation windsock pole + tapered sock
        const poleBase = [annexX + 0.85 * S, L.apronH + L.annexH + 2.55 * S, annexZ + 2.1 * S];
        const poleTop = [annexX + 0.85 * S, L.apronH + L.annexH + 5.65 * S, annexZ + 2.1 * S];
        animGroup.add(makeStrutBetween('hangar_windsock_mast', poleBase, poleTop, [0.09 * S, 0.06 * S], matSteel, { embed: 0.08 * S }));

        const rSock = 0.34 * S;
        const sockGeo = makeLatheProfile([
            [0, 0], [rSock, 0], [rSock * 0.78, 0.85 * S], [rSock * 0.48, 1.85 * S], [0, 1.95 * S]
        ], 10);
        sockGeo.rotateZ(-Math.PI * 0.44);
        const windsock = markNamedPart(makeMesh('hangar_windsock_cone', sockGeo, matSafety));
        windsock.position.set(poleTop[0] + 0.10 * S, poleTop[1] - 0.12 * S, poleTop[2]);
        animGroup.add(windsock);
        sockGeo.dispose();

        // Corner apron floodlight stanchions
        const floodHeadGeo = makeRoundedBox(0.95 * S, 0.52 * S, 0.48 * S, 0.06 * S, 1, 2.4);
        const floodLensGeo = makeRoundedBox(0.78 * S, 0.34 * S, 0.12 * S, 0.03 * S, 1, 2.4);
        for (const [fx, fz, fTag] of [[-0.90, 0.88, 'l'], [0.90, 0.88, 'r']]) {
            const foot = makeMesh(`hangar_flood_base_${fTag}`, makeRoundedBox(0.68 * S, 0.52 * S, 0.68 * S, 0.08 * S, 1, 2.4), matDark);
            placeOnPlinth(foot, apronPlinth, { xRatio: fx, zRatio: fz, margin: 0.42 * S, embed: 0.04 * S });
            animGroup.add(foot);
            const fpA = [foot.position.x, foot.position.y + 0.20 * S, foot.position.z];
            const fpB = [foot.position.x, foot.position.y + 4.8 * S, foot.position.z];
            animGroup.add(makeStrutBetween(`hangar_flood_pole_${fTag}`, fpA, fpB, [0.12 * S, 0.08 * S], matSteel, { embed: 0.06 * S }));
            const head = makeMesh(`hangar_flood_head_${fTag}`, floodHeadGeo, matDark);
            head.position.set(fpB[0], fpB[1] + 0.12 * S, fpB[2] - 0.12 * S);
            head.rotation.x = 0.22;
            animGroup.add(head);
            const lens = makeMesh(`hangar_flood_lens_${fTag}`, floodLensGeo, matGlow, false);
            lens.position.set(fpB[0], fpB[1] + 0.08 * S, fpB[2] - 0.36 * S);
            lens.rotation.x = 0.22;
            animGroup.add(lens);
        }
        floodHeadGeo.dispose();
        floodLensGeo.dispose();
    }

    // 10. Mandatory Sockets & Hollow-Bay Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.apronH, L.bayD * 0.5 + 1.85 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, mastTopY + 1.95 * S, L.bayD * 0.28], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'character_driver']
    });

    addCollider({
        name: 'col_hangar_apron',
        type: 'box',
        parentNode: animGroup,
        center: [annexShiftX, L.apronH * 0.5, 0.35 * S],
        halfExtents: [L.apronW * 0.5, L.apronH * 0.5, L.apronD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_wall_l',
        type: 'box',
        parentNode: animGroup,
        center: [hasControlAnnex ? (L.bayW * 0.5 + L.annexW * 0.36) : (L.bayW * 0.5 - L.wallT * 0.5), L.apronH + L.wallH * 0.5, 0],
        halfExtents: [hasControlAnnex ? (L.wallT + L.annexW) * 0.5 : L.wallT * 0.5, L.wallH * 0.5, L.bayD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_wall_r',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.bayW * 0.5 - L.wallT * 0.5), L.apronH + L.wallH * 0.5, 0],
        halfExtents: [L.wallT * 0.5, L.wallH * 0.5, L.bayD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_rear',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronH + (L.wallH + L.archH * 0.5) * 0.5, -L.bayD * 0.5 + L.wallT * 0.5],
        halfExtents: [L.bayW * 0.5, (L.wallH + L.archH * 0.5) * 0.5, L.wallT * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronH + L.wallH + L.archH * 0.5, 0],
        halfExtents: [L.bayW * 0.5 + 0.4 * S, L.archH * 0.5 + 0.3 * S, L.bayD * 0.5 + 0.45 * S],
        layer: 'architecture'
    });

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