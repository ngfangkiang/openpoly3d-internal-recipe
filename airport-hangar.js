// Asset: airport_hangar | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Articulated Twin Sliding Doors + Radar

export const meta = {
    id: 'airport_hangar',
    name: 'Airport Maintenance Hangar',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'sliding_hangar_doors', 'night_beacon'],
    sceneTags: ['airport', 'hangar', 'aviation', 'landmark', 'building', 'control_tower', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_steel', options: ['aviation_steel', 'cargo_amber', 'navy_hangar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        hasApronLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Skyport Ops Hangar',
            values: { colorway: 'aviation_steel', accentColor: '', doorOpen: 0.35, hasControlTower: true, hasApronLights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Hangar',
            values: { colorway: 'cargo_amber', accentColor: '', doorOpen: 0.20, hasControlTower: false, hasApronLights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Heavy-Lift Bay',
            values: { colorway: 'aviation_steel', accentColor: '', doorOpen: 0.85, hasControlTower: true, hasApronLights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Apron Operations',
            values: { colorway: 'navy_hangar', accentColor: '#00E5FF', doorOpen: 0.65, hasControlTower: true, hasApronLights: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sealed Cargo Vault',
            values: { colorway: 'cargo_amber', accentColor: '#FF9E2C', doorOpen: 0.0, hasControlTower: false, hasApronLights: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_pushback_tug', 'airport_fuel_tanker', 'airport_runway_light_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_steel', 'cargo_amber', 'navy_hangar'], 'aviation_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const hasApronLights = options.hasApronLights !== undefined ? Boolean(options.hasApronLights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, doorOpen, hasControlTower, hasApronLights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_steel: {
            cladding: '#D8E0E8', frame: '#3A434E', trim: '#B8C4D0',
            concrete: '#8A9098', accent: '#F29422', glass: '#6CC4E8', glow: '#FF9E2C'
        },
        cargo_amber: {
            cladding: '#E4D7C3', frame: '#333A42', trim: '#C8B69A',
            concrete: '#7E8288', accent: '#D9483B', glass: '#7BC8E2', glow: '#FFBE42'
        },
        navy_hangar: {
            cladding: '#5A7188', frame: '#263240', trim: '#B8C4D0',
            concrete: '#7C848E', accent: '#E8B838', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const apronW = (hasControlTower ? 33.0 : 28.0) * S;
    const apronD = 25.0 * S;
    const apronH = 0.72 * S;
    const bayW = 22.0 * S;
    const bayD = 19.6 * S;
    const bayZ = -1.4 * S;
    const wallT = 0.86 * S;
    const wallH = 9.4 * S;
    const archH = 5.4 * S;
    const doorClearW = 16.4 * S;
    const doorClearH = 7.4 * S;
    const frontZ = bayZ + bayD * 0.5;
    const rearZ = bayZ - bayD * 0.5;
    const roofBaseY = apronH + wallH;
    const roofPeakY = roofBaseY + archH;
    const towerX = bayW * 0.5 + 2.8 * S;
    const towerZ = bayZ - 1.6 * S;
    const towerShaftH = 15.8 * S;
    const cabH = 3.5 * S;

    const L = strictLayout({
        S, apronW, apronD, apronH, bayW, bayD, bayZ, wallT, wallH, archH,
        doorClearW, doorClearH, frontZ, rearZ, roofBaseY, roofPeakY,
        towerX, towerZ, towerShaftH, cabH,
        doorLeafW: doorClearW * 0.5 + 0.14 * S,
        doorSlideMax: doorClearW * 0.48,
        hasControlTower, hasApronLights,
        smooth: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matCladding = makeMat('mat_hangar_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_hangar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matTrim = makeMat('mat_hangar_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_hangar_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.06
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_hangar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_hangar_beacon_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.06,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_cladding) matByName.mat_hangar_cladding.color.set(p.cladding);
        if (matByName.mat_hangar_frame) matByName.mat_hangar_frame.color.set(p.frame);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_accent) matByName.mat_hangar_accent.color.set(p.accent);
        if (matByName.mat_hangar_glass) matByName.mat_hangar_glass.color.set(p.glass);
        if (matByName.mat_hangar_glow) {
            matByName.mat_hangar_glow.color.set(g);
            setDayEmissive(matByName.mat_hangar_glow, g, 0.32);
            setNightEmissive(matByName.mat_hangar_glow, g, 1.60);
        }
    });

    // --- 1. Concrete Apron Plinth & Recessed Hangar Floor ---
    const apronXShift = L.hasControlTower ? 1.8 * S : 0;
    const apron = markNamedPart(makeMesh('hangar_apron_base', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.14 * S, 2, L.smooth), matConcrete));
    apron.position.set(apronXShift, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const floorDeck = markNamedPart(makeMesh('hangar_floor_deck', makeRoundedBox(L.bayW - L.wallT * 1.4, 0.10 * S, L.bayD - 0.6 * S, 0.03 * S, 1, 2.4), matFrame));
    floorDeck.position.set(0, L.apronH + 0.03 * S, L.bayZ);
    animGroup.add(floorDeck);

    const matTaxiDecal = makeCanvasDecal('mat_hangar_taxi_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(w * 0.47, h * 0.06, w * 0.06, h * 0.88);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx2d.fillStyle = '#EAECEF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.82, w * 0.65);
    }, { width: 512, height: 512, roughness: 0.82 });
    mountSurfaceDecal('hangar_floor_taxi_marking', floorDeck, matTaxiDecal, [L.bayW * 0.72, L.bayD * 0.78], {
        face: '+y', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // --- 2. Main Hangar Shell (Side Walls, Rear Wall, Front Portal) ---
    const bayGroup = makeGroup('hangar_bay_group');
    animGroup.add(bayGroup);

    const sideWallGeo = makeRoundedBox(L.wallT, L.wallH + 0.08 * S, L.bayD, 0.09 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`hangar_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matCladding));
        wall.position.set(sx * (L.bayW * 0.5 - L.wallT * 0.5), L.apronH + L.wallH * 0.5 - 0.04 * S, L.bayZ);
        bayGroup.add(wall);
    }
    sideWallGeo.dispose();

    const rearWallW = L.bayW - L.wallT * 2.0 + 0.08 * S;
    const rearWall = markNamedPart(makeMesh('hangar_wall_back', makeRoundedBox(rearWallW, L.wallH + 0.08 * S, L.wallT, 0.09 * S, 2, L.smooth), matCladding));
    rearWall.position.set(0, L.apronH + L.wallH * 0.5 - 0.04 * S, L.rearZ + L.wallT * 0.5 + 0.04 * S);
    bayGroup.add(rearWall);

    // Side structural buttresses & clerestory glazing
    const sideRibGeo = makeRoundedBox(0.36 * S, L.wallH - 0.35 * S, 0.56 * S, 0.06 * S, 1, 2.4);
    const sideWinGeo = makeRoundedBox(0.14 * S, 1.45 * S, L.bayD - 3.6 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (let ri = 0; ri < 4; ri++) {
            const rz = L.rearZ + 2.6 * S + ri * ((L.bayD - 5.2 * S) / 3);
            const rib = makeMesh(`hangar_side_rib_${sideTag}_${ri + 1}`, sideRibGeo, matFrame);
            rib.position.set(sx * (L.bayW * 0.5 + 0.14 * S), L.apronH + L.wallH * 0.5 - 0.12 * S, rz);
            bayGroup.add(rib);
        }
        const winStrip = makeMesh(`hangar_side_glass_${sideTag}`, sideWinGeo, matGlass, false);
        winStrip.position.set(sx * (L.bayW * 0.5 + 0.05 * S), L.apronH + L.wallH - 1.65 * S, L.bayZ);
        bayGroup.add(winStrip);
    }
    sideRibGeo.dispose(); sideWinGeo.dispose();

    // Rear wall pilasters, HVAC louvers & service door (back_34 polish)
    const rearPilGeo = makeRoundedBox(0.62 * S, L.wallH - 0.25 * S, 0.48 * S, 0.07 * S, 1, 2.4);
    for (const [pi, px] of [[-6.4 * S], [0], [6.4 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const pil = makeMesh(`hangar_rear_pilaster_${pi}`, rearPilGeo, matFrame);
        pil.position.set(px, L.apronH + L.wallH * 0.5 - 0.08 * S, L.rearZ - 0.18 * S);
        bayGroup.add(pil);
    }
    rearPilGeo.dispose();

    const hvacGeo = makeRecessedPanel(3.2 * S, 2.0 * S, 0.62 * S, 0.24 * S, 0.36 * S, 0.05 * S, { face: '-z' });
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`hangar_rear_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matFrame);
        hvac.position.set(sx * 3.4 * S, L.apronH + 5.6 * S, L.rearZ - 0.26 * S);
        bayGroup.add(hvac);
    }
    hvacGeo.dispose();

    const rearDoorAlcove = makeMesh('hangar_rear_service_door', makeRecessedPanel(2.4 * S, 3.2 * S, 0.56 * S, 0.22 * S, 0.34 * S, 0.05 * S, { face: '-z' }), matFrame);
    rearDoorAlcove.position.set(-3.4 * S, L.apronH + 1.62 * S, L.rearZ - 0.24 * S);
    const rearCanopy = makeMesh('hangar_rear_door_canopy', makeRoundedBox(3.1 * S, 0.24 * S, 1.35 * S, 0.05 * S, 1, 2.4), matAccent);
    rearCanopy.position.set(-3.4 * S, L.apronH + 3.42 * S, L.rearZ - 0.62 * S);
    bayGroup.add(rearDoorAlcove, rearCanopy);

    // Front portal jamb piers & overhanging header beam
    const pierW = (L.bayW - L.doorClearW) * 0.5;
    const pierGeo = makeRoundedBox(pierW + 0.16 * S, L.wallH + 0.10 * S, L.wallT + 0.32 * S, 0.10 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const pier = markNamedPart(makeMesh(`hangar_front_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matFrame));
        pier.position.set(sx * (L.doorClearW * 0.5 + pierW * 0.5), L.apronH + L.wallH * 0.5 - 0.05 * S, L.frontZ - L.wallT * 0.45);
        bayGroup.add(pier);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.doorClearH;
    const frontHeader = markNamedPart(makeMesh('hangar_front_header', makeRoundedBox(L.bayW + 0.48 * S, headerH + 0.18 * S, 1.55 * S, 0.10 * S, 2, L.smooth), matFrame));
    frontHeader.position.set(0, L.apronH + L.doorClearH + headerH * 0.5 + 0.05 * S, L.frontZ + 0.14 * S);
    bayGroup.add(frontHeader);

    const headerStripe = makeMesh('hangar_front_accent_band', makeRoundedBox(L.bayW + 0.54 * S, 0.26 * S, 1.62 * S, 0.05 * S, 1, 2.4), matAccent);
    headerStripe.position.set(0, L.apronH + L.doorClearH + 0.22 * S, L.frontZ + 0.14 * S);
    bayGroup.add(headerStripe);

    // 512px Front Hangar Identification Plaque
    const matSignDecal = makeCanvasDecal('mat_hangar_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(24, 24, 34, h - 48);
        ctx2d.fillRect(w - 58, 24, 34, h - 48);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANGAR 04 · SKYPORT', w * 0.5, h * 0.52, w - 150);
    }, { width: 512, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });
    mountSurfaceDecal('hangar_front_sign_plaque', frontHeader, matSignDecal, [8.8 * S, 1.42 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // External Cantilevered Door Guide Tracks & Outrigger Struts
    const trackLen = L.doorClearW + L.doorLeafW * 1.95;
    const upperTrack = makeMesh('hangar_door_track_rail', makeRoundedBox(trackLen, 0.34 * S, 0.44 * S, 0.06 * S, 1, 2.4), matTrim);
    upperTrack.position.set(0, L.apronH + L.doorClearH + 0.02 * S, L.frontZ + 0.62 * S);
    bayGroup.add(upperTrack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const postX = sx * (trackLen * 0.48);
        const post = makeMesh(`hangar_track_post_${tag}`, makeRoundedBox(0.34 * S, L.doorClearH + 0.25 * S, 0.34 * S, 0.05 * S, 1, 2.4), matFrame);
        post.position.set(postX, L.apronH + (L.doorClearH + 0.25 * S) * 0.5 - 0.04 * S, L.frontZ + 0.62 * S);
        bayGroup.add(post);
        makeStrutBetween(
            `hangar_track_brace_${tag}`,
            [sx * (L.bayW * 0.5 - 0.15 * S), L.apronH + L.doorClearH - 1.4 * S, L.frontZ + 0.45 * S],
            [postX, L.apronH + L.doorClearH - 0.06 * S, L.frontZ + 0.62 * S],
            0.14 * S, matTrim, { embed: 0.08 * S, parent: bayGroup }
        );
    }

    // --- 3. Vaulted Barrel Arch Roof, External Truss Ribs & Skylight Monitor ---
    const archPts = [];
    const archHalfW = L.bayW * 0.5 + 0.55 * S;
    const archSegs = 12;
    archPts.push([-archHalfW, 0]);
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        const ax = Math.cos(ang) * archHalfW;
        const ay = 0.45 * S + Math.sin(ang) * (L.archH - 0.45 * S);
        archPts.push([ax, ay]);
    }
    archPts.push([archHalfW, 0]);

    const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.bayD + 1.15 * S, 0.12 * S, { axis: 'z', bevelSegments: 2 }));
    const vaultRoof = markNamedPart(makeMesh('hangar_vault_roof', roofGeo, matCladding));
    vaultRoof.position.set(0, L.roofBaseY - 0.08 * S, L.bayZ);
    bayGroup.add(vaultRoof);
    roofGeo.dispose();

    const ribPts = [];
    const ribHalfW = archHalfW + 0.24 * S;
    ribPts.push([-ribHalfW, -0.05 * S]);
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        ribPts.push([Math.cos(ang) * ribHalfW, 0.48 * S + Math.sin(ang) * (L.archH - 0.22 * S)]);
    }
    ribPts.push([ribHalfW, -0.05 * S]);
    const archRibGeo = makeBeveledExtrude(ribPts, 0.52 * S, 0.06 * S, { axis: 'z', bevelSegments: 1 });
    for (let ri = 0; ri < 5; ri++) {
        const rz = L.rearZ + 0.65 * S + ri * ((L.bayD - 1.3 * S) / 4);
        const rib = makeMesh(`hangar_arch_rib_${ri + 1}`, archRibGeo, matFrame);
        rib.position.set(0, L.roofBaseY - 0.08 * S, rz);
        bayGroup.add(rib);
    }
    archRibGeo.dispose();

    const roofMonitor = markNamedPart(makeMesh('hangar_roof_monitor', makeRoundedBox(3.6 * S, 1.15 * S, L.bayD - 2.6 * S, 0.10 * S, 2, L.smooth), matFrame));
    roofMonitor.position.set(0, L.roofPeakY + 0.26 * S, L.bayZ);
    bayGroup.add(roofMonitor);

    const skylightGeo = makeRoundedBox(0.16 * S, 0.62 * S, L.bayD - 3.6 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sky = makeMesh(`hangar_skylight_${sx > 0 ? 'l' : 'r'}`, skylightGeo, matGlass, false);
        sky.position.set(sx * 1.82 * S, L.roofPeakY + 0.28 * S, L.bayZ);
        bayGroup.add(sky);
    }
    skylightGeo.dispose();

    // Central Ridge Aviation Mast & Red Obstacle Beacon
    const ridgeMastH = L.hasControlTower ? 4.2 * S : 8.6 * S;
    const ridgeMast = makeMesh('hangar_ridge_mast', makeTaperedTube([[0, 0, 0], [0, ridgeMastH, 0]], [0.22 * S, 0.08 * S], 6, 8), matTrim);
    ridgeMast.position.set(0, L.roofPeakY + 0.72 * S, L.bayZ - 3.5 * S);
    const ridgeBeacon = makeMesh('hangar_ridge_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeaconRed, false);
    ridgeBeacon.position.set(0, L.roofPeakY + 0.72 * S + ridgeMastH + 0.18 * S, L.bayZ - 3.5 * S);
    bayGroup.add(ridgeMast, ridgeBeacon);

    // --- 4. Interior Hangar Bay Details (Gantry Crane, High-Bay Lights, Rear Tool Rack) ---
    const gantryBeam = markNamedPart(makeMesh('hangar_gantry_beam', makeRoundedBox(L.bayW - L.wallT * 2.1, 0.65 * S, 0.58 * S, 0.06 * S, 1, 2.4), matAccent));
    gantryBeam.position.set(0, L.apronH + L.doorClearH + 0.55 * S, L.bayZ + 1.8 * S);
    const gantryHoist = makeMesh('hangar_gantry_hoist', makeRoundedBox(1.55 * S, 0.85 * S, 1.05 * S, 0.08 * S, 1, 2.4), matFrame);
    gantryHoist.position.set(-2.4 * S, L.apronH + L.doorClearH + 0.12 * S, L.bayZ + 1.8 * S);
    bayGroup.add(gantryBeam, gantryHoist);

    const bayLightGeo = makeRoundedBox(2.2 * S, 0.24 * S, 0.75 * S, 0.04 * S, 1, 2.4);
    for (const [li, lx] of [[-5.2 * S], [0], [5.2 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const light = makeMesh(`hangar_bay_light_${li}`, bayLightGeo, matGlow, false);
        light.position.set(lx, L.apronH + L.wallH - 0.32 * S, L.bayZ + 3.2 * S);
        bayGroup.add(light);
    }
    bayLightGeo.dispose();

    const rearRack = makeMesh('hangar_interior_rack', makeRoundedBox(6.4 * S, 3.2 * S, 1.2 * S, 0.08 * S, 1, 2.4), matFrame);
    rearRack.position.set(3.8 * S, L.apronH + 1.64 * S, L.rearZ + L.wallT + 0.75 * S);
    bayGroup.add(rearRack);

    // --- 5. Articulated Twin Sliding Hangar Doors (Prismatic Slide Joints) ---
    const doorRibGeo = makeRoundedBox(0.24 * S, L.doorClearH - 0.55 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    const rollerGeo = new THREE.CylinderGeometry(0.18 * S, 0.18 * S, 0.22 * S, 10);
    rollerGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const restX = sx * (L.doorLeafW * 0.5 - 0.04 * S);
        const doorPivot = mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [restX, L.apronH + L.doorClearH * 0.5, L.frontZ + 0.62 * S], {
            role: 'hangar_door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: sx > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
            defaultOpenRatio: doorOpen
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, [0, 0, 0], [sx * L.doorSlideMax * doorOpen, 0, 0]);

        const panel = markNamedPart(makeMesh(
            `hangar_door_panel_${tag}`,
            makeRecessedPanel(L.doorLeafW, L.doorClearH - 0.14 * S, 0.36 * S, 0.38 * S, 0.14 * S, 0.05 * S, { face: '+z' }),
            matCladding
        ));
        doorOffset.add(panel);

        const hazardBand = makeMesh(`hangar_door_hazard_${tag}`, makeRoundedBox(L.doorLeafW - 0.28 * S, 0.72 * S, 0.42 * S, 0.04 * S, 1, 2.4), matAccent);
        hazardBand.position.set(0, -L.doorClearH * 0.5 + 0.54 * S, 0.02 * S);
        doorOffset.add(hazardBand);

        for (const rx of [-L.doorLeafW * 0.28, L.doorLeafW * 0.28]) {
            const dRib = makeMesh(`hangar_door_rib_${tag}_${rx > 0 ? 'a' : 'b'}`, doorRibGeo, matFrame);
            dRib.position.set(rx, 0.18 * S, 0.14 * S);
            doorOffset.add(dRib);
            const roller = makeMesh(`hangar_door_roller_${tag}_${rx > 0 ? 'a' : 'b'}`, rollerGeo, matTrim);
            roller.position.set(rx, L.doorClearH * 0.5 - 0.04 * S, 0);
            doorOffset.add(roller);
        }
    }
    doorRibGeo.dispose(); rollerGeo.dispose();

    // --- 6. Asymmetric Flight-Ops Control Tower & Rotating Radar (Structure Knob) ---
    let towerGroup = null;
    if (L.hasControlTower) {
        towerGroup = makeGroup('hangar_control_tower_group');
        animGroup.add(towerGroup);

        const towerBaseY = L.apronH - 0.06 * S;
        const shaft = markNamedPart(makeMesh('tower_shaft_main', makeRoundedBox(4.8 * S, L.towerShaftH, 5.2 * S, 0.16 * S, 2, L.smooth, 0.84), matCladding));
        shaft.position.set(L.towerX, towerBaseY + L.towerShaftH * 0.5, L.towerZ);
        towerGroup.add(shaft);

        // Skybridge connector embedding into main hangar +X side wall
        const bridge = makeMesh('tower_hangar_bridge', makeRoundedBox(2.2 * S, 3.6 * S, 3.8 * S, 0.10 * S, 1, 2.4), matFrame);
        bridge.position.set(L.bayW * 0.5 + 0.65 * S, L.apronH + 4.4 * S, L.towerZ);
        towerGroup.add(bridge);

        const finGeo = makeRoundedBox(0.38 * S, L.towerShaftH - 0.6 * S, 0.38 * S, 0.06 * S, 1, 2.4);
        for (const [fx, fz] of [[-2.1 * S, 2.3 * S], [2.1 * S, 2.3 * S], [-2.1 * S, -2.3 * S], [2.1 * S, -2.3 * S]]) {
            const fin = makeMesh(`tower_corner_fin_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, finGeo, matFrame);
            fin.position.set(L.towerX + fx, towerBaseY + L.towerShaftH * 0.5 - 0.1 * S, L.towerZ + fz);
            towerGroup.add(fin);
        }
        finGeo.dispose();

        // Cantilevered Control Observation Cab
        const cabBaseY = towerBaseY + L.towerShaftH - 0.08 * S;
        const cabFloor = markNamedPart(makeMesh('tower_obs_floor', makeRoundedBox(6.2 * S, 0.68 * S, 6.2 * S, 0.12 * S, 2, L.smooth), matFrame));
        cabFloor.position.set(L.towerX, cabBaseY + 0.34 * S, L.towerZ);
        towerGroup.add(cabFloor);

        const cabCore = makeMesh('tower_obs_core', makeRoundedBox(4.0 * S, L.cabH - 0.4 * S, 4.0 * S, 0.10 * S, 1, 2.4), matFrame);
        cabCore.position.set(L.towerX, cabBaseY + 0.68 * S + (L.cabH - 0.4 * S) * 0.5, L.towerZ);
        towerGroup.add(cabCore);

        const cabGlass = markNamedPart(makeMesh('tower_obs_glass', makeRoundedBox(5.65 * S, L.cabH - 0.65 * S, 5.65 * S, 0.14 * S, 2, L.smooth, 1.12), matGlass, false));
        cabGlass.position.set(L.towerX, cabBaseY + 0.68 * S + (L.cabH - 0.65 * S) * 0.5, L.towerZ);
        towerGroup.add(cabGlass);

        const cabGlowRing = makeMesh('tower_obs_console_glow', makeRoundedBox(4.4 * S, 0.32 * S, 4.4 * S, 0.05 * S, 1, 2.4), matGlow, false);
        cabGlowRing.position.set(L.towerX, cabBaseY + 1.15 * S, L.towerZ);
        towerGroup.add(cabGlowRing);

        const cabRoofY = cabBaseY + 0.68 * S + L.cabH - 0.55 * S;
        const cabRoof = markNamedPart(makeMesh('tower_obs_roof', makeRoundedBox(6.8 * S, 0.58 * S, 6.8 * S, 0.12 * S, 2, L.smooth), matCladding));
        cabRoof.position.set(L.towerX, cabRoofY + 0.29 * S, L.towerZ);
        const cabRoofBand = makeMesh('tower_obs_roof_band', makeRoundedBox(6.92 * S, 0.22 * S, 6.92 * S, 0.05 * S, 1, 2.4), matAccent);
        cabRoofBand.position.set(L.towerX, cabRoofY + 0.26 * S, L.towerZ);
        towerGroup.add(cabRoof, cabRoofBand);

        // Rotating Surveillance Radar Assembly
        const radarTopY = cabRoofY + 0.58 * S;
        const radarPedestal = makeMesh('tower_radar_pedestal', makeTaperedTube([[0, 0, 0], [0, 1.35 * S, 0]], [0.55 * S, 0.32 * S], 6, 10), matFrame);
        radarPedestal.position.set(L.towerX, radarTopY - 0.06 * S, L.towerZ);
        towerGroup.add(radarPedestal);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [L.towerX, radarTopY + 1.28 * S, L.towerZ], {
            role: 'radar_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const radarDish = markNamedPart(makeMesh('tower_radar_dish', makeCurvedPatch(3.4 * S, 1.15 * S, 0.18 * S, 0.42, 0.28, { segX: 10, segY: 5 }), matTrim));
        radarDish.position.set(0, 0.42 * S, -0.22 * S);
        const radarBar = makeMesh('tower_radar_bar', makeRoundedBox(3.55 * S, 0.22 * S, 0.24 * S, 0.04 * S, 1, 2.4), matAccent);
        radarBar.position.set(0, 0.42 * S, -0.32 * S);
        radarPivot.add(radarDish, radarBar);
        makeStrutBetween('tower_radar_feed', [0, 0.42 * S, -0.14 * S], [0, 0.52 * S, 0.58 * S], 0.08 * S, matFrame, { embed: 0.04 * S, parent: radarPivot });

        // Tower Corner Communications Spire & Beacon (reaches ~25.5m)
        const spireH = 4.4 * S;
        const spireX = L.towerX + 2.2 * S;
        const spireZ = L.towerZ - 2.2 * S;
        const commSpire = makeMesh('tower_comm_spire', makeTaperedTube([[0, 0, 0], [0, spireH, 0]], [0.18 * S, 0.06 * S], 6, 8), matTrim);
        commSpire.position.set(spireX, radarTopY - 0.05 * S, spireZ);
        const commBeacon = makeMesh('tower_comm_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeaconRed, false);
        commBeacon.position.set(spireX, radarTopY + spireH + 0.16 * S, spireZ);
        towerGroup.add(commSpire, commBeacon);
    }

    // --- 7. Apron Floodlight Masts, Windsock & Safety Bollards (Structure Knob) ---
    if (L.hasApronLights) {
        const mastGeo = makeTaperedTube([[0, 0, 0], [0, 8.2 * S, 0]], [0.24 * S, 0.12 * S], 6, 8);
        const headGeo = makeRoundedBox(1.45 * S, 0.48 * S, 0.45 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(1.22 * S, 0.30 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        for (const [fx, fz, tag] of [[-0.86, 0.86, 'r'], [0.86, 0.86, 'l']]) {
            const mast = makeMesh(`apron_flood_mast_${tag}`, mastGeo, matFrame);
            placeOnPlinth(mast, apron, { xRatio: fx, zRatio: fz, margin: 0.5 * S, embed: 0.06 * S });
            animGroup.add(mast);

            const head = makeMesh(`apron_flood_head_${tag}`, headGeo, matTrim);
            head.position.set(mast.position.x, L.apronH + 8.1 * S, mast.position.z);
            head.rotation.set(0.32, fx > 0 ? -0.45 : 0.45, 0);
            animGroup.add(head);

            const lens = makeMesh(`apron_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(mast.position.x, L.apronH + 8.02 * S, mast.position.z - 0.16 * S);
            lens.rotation.copy(head.rotation);
            animGroup.add(lens);
        }
        mastGeo.dispose(); headGeo.dispose(); lensGeo.dispose();

        // Aviation Windsock on -X rear-side apron
        const sockMast = makeMesh('apron_windsock_mast', makeTaperedTube([[0, 0, 0], [0, 5.4 * S, 0]], [0.14 * S, 0.08 * S], 5, 8), matTrim);
        placeOnPlinth(sockMast, apron, { xRatio: -0.88, zRatio: -0.35, margin: 0.4 * S, embed: 0.05 * S });
        const sockCone = makeMesh('apron_windsock_cone', makeTaperedTube(
            [[0, 0, 0], [-0.95 * S, -0.10 * S, 0.35 * S], [-2.1 * S, -0.32 * S, 0.72 * S]],
            [0.36 * S, 0.25 * S, 0.14 * S], 10, 10
        ), matAccent);
        sockCone.position.set(sockMast.position.x, L.apronH + 5.25 * S, sockMast.position.z);
        animGroup.add(sockMast, sockCone);

        // Threshold Safety Bollards
        const bollardGeo = makeRoundedBox(0.36 * S, 1.05 * S, 0.36 * S, 0.07 * S, 1, 2.4);
        for (const [bi, bx] of [[-9.8 * S], [-8.6 * S], [8.6 * S], [9.8 * S]].map((v, idx) => [idx + 1, v[0]])) {
            const bol = makeMesh(`apron_safety_bollard_${bi}`, bollardGeo, matAccent);
            bol.position.set(bx, L.apronH + 0.48 * S, L.frontZ + 1.55 * S);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.apronH + 0.08 * S, L.frontZ + 1.8 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofPeakY + 0.85 * S, L.bayZ + 2.0 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.apronH + 0.08 * S, L.bayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(apron, { name: 'col_hangar_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bayGroup, { name: 'col_hangar_bay', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerGroup) {
        addAutoCollider(towerGroup, { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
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