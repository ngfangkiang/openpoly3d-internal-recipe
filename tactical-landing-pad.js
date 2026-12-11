// Asset: tactical_landing_pad | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical VTOL / Helipad RTS Base Structure with asymmetric ATC radar tower, blast deflectors, and fuel bay.
// Ground-aligned bottom-only octagonal reinforced plinth, rotating radar dish pivot, 512px LZ-01 pad decal, night beacons.

export const meta = {
    id: 'tactical_landing_pad',
    name: 'Tactical Landing Pad',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'landing_zone', 'equippable_sockets'],
    sceneTags: ['rts', 'military', 'tactical', 'helipad', 'landing_pad', 'base', 'radar', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'arctic_ops', 'desert_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padSpan: { type: 'number', group: 'proportion', default: 7.2, min: 6.2, max: 8.4, step: 0.2 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        hasBlastDeflectors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical LZ-01',
            values: { colorway: 'olive_tactical', accentColor: '', padSpan: 7.2, hasControlTower: true, hasBlastDeflectors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost Pad',
            values: { colorway: 'desert_vanguard', accentColor: '', padSpan: 6.2, hasControlTower: false, hasBlastDeflectors: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Command Airfield',
            values: { colorway: 'olive_tactical', accentColor: '', padSpan: 8.4, hasControlTower: true, hasBlastDeflectors: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_ops', accentColor: '#00E5FF', padSpan: 7.4, hasControlTower: true, hasBlastDeflectors: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Recon Tower',
            values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', padSpan: 7.2, hasControlTower: true, hasBlastDeflectors: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_bunker', 'tactical_vtol_dropship', 'rts_radar_relay_tower', 'armored_fuel_convoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'arctic_ops', 'desert_vanguard'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padSpan = clamp(options.padSpan, 6.2, 8.4, 7.2);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const hasBlastDeflectors = options.hasBlastDeflectors !== undefined ? Boolean(options.hasBlastDeflectors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padSpan, hasControlTower, hasBlastDeflectors, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: {
            concrete: '#6F767D', armor: '#4E5B47', darkSteel: '#343B42',
            hardware: '#B4BFC9', hazard: '#E2A82E', rubber: '#262A30',
            glass: '#7CCCE8', glow: '#FF9E2C', beacon: '#00E5FF'
        },
        arctic_ops: {
            concrete: '#9AA5B1', armor: '#CFD8E0', darkSteel: '#3A4452',
            hardware: '#BCC8D4', hazard: '#E07A2E', rubber: '#28303A',
            glass: '#8FD3F4', glow: '#00E5FF', beacon: '#00E5FF'
        },
        desert_vanguard: {
            concrete: '#9E8F7A', armor: '#B59B72', darkSteel: '#3E3934',
            hardware: '#C2B299', hazard: '#D98C2B', rubber: '#2B2825',
            glass: '#7EC4D6', glow: '#FF9E2C', beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        S,
        padSpan: padSpan * S,
        rPlinthBot: padSpan * 0.56 * S,
        rPlinthTop: padSpan * 0.51 * S,
        plinthH: 0.72 * S,
        rDeck: padSpan * 0.48 * S,
        deckH: 0.22 * S,
        deckTopY: 0.92 * S,
        rPad: padSpan * 0.40 * S,
        padLiftH: 0.06 * S,
        rampW: 2.35 * S,
        rampLen: 1.65 * S,
        rampPitch: 0.42,
        towerX: -(padSpan * 0.36 * S),
        towerZ: -(padSpan * 0.34 * S),
        towerBaseW: 1.62 * S,
        towerShaftW: 1.38 * S,
        towerShaftH: 2.65 * S,
        cabW: 1.88 * S,
        cabH: 1.24 * S,
        cabD: 1.78 * S,
        rRadarDish: 0.66 * S,
        depotX: padSpan * 0.35 * S,
        depotZ: -(padSpan * 0.06 * S),
        rTank: 0.34 * S,
        tankLen: 1.48 * S,
        rBeacon: 0.11 * S
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matArmor = makeMat('mat_pad_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_pad_dark_steel', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.06
    });
    const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.76, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_pad_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matAmberGlow = makeMat('mat_pad_amber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_armor) matByName.mat_pad_armor.color.set(p.armor);
        if (matByName.mat_pad_dark_steel) matByName.mat_pad_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
        if (matByName.mat_pad_glass) {
            matByName.mat_pad_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_pad_glass, g, 0.10);
            setNightEmissive(matByName.mat_pad_glass, g, 0.85);
        }
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(b);
            setDayEmissive(matByName.mat_pad_beacon, b, 0.38);
            setNightEmissive(matByName.mat_pad_beacon, b, 1.75);
        }
        if (matByName.mat_pad_amber_glow) {
            matByName.mat_pad_amber_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_amber_glow, g, 0.28);
            setNightEmissive(matByName.mat_pad_amber_glow, g, 1.55);
        }
    });

    // ---- PRIMARY: Reinforced Octagonal Plinth, Stepped Armor Deck & LZ-01 Apron ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.16 * S],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8);
    plinthGeo.rotateY(Math.PI / 8);
    const plinthMesh = markNamedPart(makeMesh('pad_octagonal_plinth', bakeConvexEdgeHighlight(plinthGeo), matConcrete));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rDeck, L.plinthH - 0.02 * S],
        [L.rDeck, L.deckTopY - 0.04 * S],
        [L.rDeck - 0.06 * S, L.deckTopY],
        [0, L.deckTopY]
    ], 8);
    deckGeo.rotateY(Math.PI / 8);
    const deckMesh = markNamedPart(makeMesh('pad_armor_deck', bakeConvexEdgeHighlight(deckGeo), matDarkSteel));
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const apronGeo = makeLatheProfile([
        [0, L.deckTopY - 0.01 * S],
        [L.rPad, L.deckTopY - 0.01 * S],
        [L.rPad - 0.05 * S, L.deckTopY + L.padLiftH],
        [0, L.deckTopY + L.padLiftH]
    ], 16);
    const apronMesh = markNamedPart(makeMesh('pad_landing_apron', apronGeo, matConcrete));
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const padDecalMat = makeCanvasDecal('mat_pad_lz_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx2d.fillStyle = '#363C44';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - 20, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#D8E0E8';
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([28, 18]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - 58, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.fillStyle = pal.hazard;
        const hW = w * 0.34, hH = h * 0.40, barT = w * 0.075;
        ctx2d.fillRect(cx - hW * 0.5, cy - hH * 0.5, barT, hH);
        ctx2d.fillRect(cx + hW * 0.5 - barT, cy - hH * 0.5, barT, hH);
        ctx2d.fillRect(cx - hW * 0.5, cy - barT * 0.5, hW, barT);

        ctx2d.fillStyle = '#E8EEF2';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LZ-01', cx, cy + rOuter * 0.66, w * 0.46);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.05 });

    const padDecalDia = (L.rPad - 0.14 * S) * 2;
    mountSurfaceDecal('pad_lz_stencil_decal', apronMesh, padDecalMat, [padDecalDia, padDecalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- SECONDARY: Corner Armor Piers, Perimeter Approach Beacons & Tie-Down Cleats ----
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, L.deckTopY + 0.14 * S, 0.88 * S, 0.08 * S, 2, smoothVal, 0.90));
    const pierCapGeo = makeRoundedBox(0.96 * S, 0.12 * S, 0.96 * S, 0.04 * S, 1, smoothVal);
    const pierDist = L.rPlinthTop * 0.86;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const px = Math.cos(ang) * pierDist;
        const pz = Math.sin(ang) * pierDist;
        const pier = makeMesh(`pad_corner_pier_${i + 1}`, pierGeo, matArmor);
        pier.position.set(px, (L.deckTopY + 0.14 * S) * 0.5, pz);
        pier.rotation.y = Math.PI * 0.25;
        const cap = makeMesh(`pad_corner_cap_${i + 1}`, pierCapGeo, matDarkSteel);
        cap.position.set(px, L.deckTopY + 0.14 * S, pz);
        cap.rotation.y = Math.PI * 0.25;
        animGroup.add(pier, cap);
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    const beaconPodGeo = makeRoundedBox(0.32 * S, 0.18 * S, 0.32 * S, 0.04 * S, 1, smoothVal, 0.85);
    const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beaconRingR = L.rDeck * 0.88;
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI / 4) + Math.PI / 8;
        const bx = Math.cos(ang) * beaconRingR;
        const bz = Math.sin(ang) * beaconRingR;
        const pod = makeMesh(`pad_beacon_pod_${i + 1}`, beaconPodGeo, matDarkSteel);
        pod.position.set(bx, L.deckTopY + 0.07 * S, bz);
        pod.rotation.y = -ang;
        const lens = makeMesh(`pad_beacon_lens_${i + 1}`, beaconLensGeo, i % 2 === 0 ? matBeacon : matAmberGlow, false);
        lens.position.set(bx, L.deckTopY + 0.18 * S, bz);
        animGroup.add(pod, lens);
    }
    beaconPodGeo.dispose();
    beaconLensGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, 0.16 * S, 0.025 * S, 1, smoothVal));
    const cleatR = L.rPad + 0.14 * S;
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const cl = makeMesh(`pad_tiedown_cleat_${i + 1}`, cleatGeo, matHardware);
        cl.position.set(Math.cos(ang) * cleatR, L.deckTopY + 0.04 * S, Math.sin(ang) * cleatR);
        cl.rotation.y = -ang;
        animGroup.add(cl);
    }
    cleatGeo.dispose();

    // ---- SECONDARY: Front Armored Boarding Ramp (+Z) & Service Vents ----
    const rampFrontEdgeZ = L.rPlinthTop * Math.cos(Math.PI / 8);
    const rampCenterZ = rampFrontEdgeZ + L.rampLen * 0.42;
    const rampSlab = markNamedPart(makeMesh('pad_front_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.22 * S, L.rampLen, 0.04 * S, 2, smoothVal)), matDarkSteel));
    rampSlab.position.set(0, L.deckTopY * 0.48, rampCenterZ);
    rampSlab.rotation.x = L.rampPitch;
    animGroup.add(rampSlab);

    const curbGeo = makeRoundedBox(0.22 * S, 0.26 * S, L.rampLen * 0.96, 0.03 * S, 1, smoothVal);
    const bollardGeo = makeRoundedBox(0.24 * S, 0.52 * S, 0.24 * S, 0.04 * S, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`pad_ramp_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(sgn * (L.rampW * 0.5 + 0.08 * S), L.deckTopY * 0.54, rampCenterZ);
        curb.rotation.x = L.rampPitch;
        const bol = makeMesh(`pad_ramp_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bol.position.set(sgn * (L.rampW * 0.5 + 0.14 * S), 0.26 * S, rampCenterZ + L.rampLen * 0.46);
        animGroup.add(curb, bol);
    }
    curbGeo.dispose();
    bollardGeo.dispose();

    const ventGeo = makeRecessedPanel(0.92 * S, 0.42 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '+x' });
    const sideFaceX = L.rPlinthTop * Math.cos(Math.PI / 8) + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`pad_side_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matDarkSteel);
        vent.position.set(sgn * sideFaceX, L.plinthH * 0.54, 0.55 * S);
        if (sgn < 0) vent.rotation.y = Math.PI;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const conduitGeo = makeRoundedBox(0.68 * S, 0.34 * S, 0.38 * S, 0.04 * S, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const box = makeMesh(`pad_rear_junction_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matArmor);
        box.position.set(sgn * 1.15 * S, 0.36 * S, -(rampFrontEdgeZ + 0.10 * S));
        animGroup.add(box);
    }
    conduitGeo.dispose();

    // ---- HERO ASYMMETRY 1: Asymmetric ATC Control Tower & Rotating Radar Dish ----
    if (hasControlTower) {
        const towerBaseH = L.deckTopY + 0.16 * S;
        const towerBase = markNamedPart(makeMesh('atc_tower_base', bakeConvexEdgeHighlight(makeRoundedBox(L.towerBaseW, towerBaseH, L.towerBaseW, 0.08 * S, 2, smoothVal, 0.94)), matConcrete));
        towerBase.position.set(L.towerX, towerBaseH * 0.5, L.towerZ);
        animGroup.add(towerBase);

        const shaftBaseY = towerBaseH - 0.04 * S;
        const towerShaft = markNamedPart(makeMesh('atc_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerShaftW, L.towerShaftH, L.towerShaftW, 0.07 * S, 2, smoothVal, 0.90)), matArmor));
        towerShaft.position.set(L.towerX, shaftBaseY + L.towerShaftH * 0.5, L.towerZ);
        animGroup.add(towerShaft);

        const hatchY = shaftBaseY + 0.72 * S;
        const hatchFaceZ = L.towerZ + L.towerShaftW * 0.5 * (1 - 0.10 * (0.72 * S / L.towerShaftH)) + 0.04 * S;
        const hatchPanel = makeMesh('atc_access_hatch', makeRecessedPanel(0.68 * S, 1.06 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S), matDarkSteel);
        hatchPanel.position.set(L.towerX, hatchY, hatchFaceZ);
        animGroup.add(hatchPanel);

        const hatchDecalMat = makeCanvasDecal('mat_atc_hatch_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#262C34';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.fillRect(0, 0, w, h * 0.22);
            ctx2d.fillStyle = '#1E2228';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ATC-01', w * 0.5, h * 0.11, w * 0.86);
            ctx2d.fillStyle = '#D8E0E8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('AUTHORIZED', w * 0.5, h * 0.56, w * 0.84);
            ctx2d.fillText('CREW ONLY', w * 0.5, h * 0.74, w * 0.84);
        }, { width: 256, height: 384, roughness: 0.45, metalness: 0.12 });
        mountSurfaceDecal('atc_hatch_decal', hatchPanel, hatchDecalMat, [0.46 * S, 0.82 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Catwalk ladder struts connecting deck to tower shaft
        const ladderZ = L.towerZ + L.towerShaftW * 0.5 + 0.14 * S;
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`atc_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [L.towerX + dx, L.deckTopY - 0.02 * S, ladderZ], [L.towerX + dx, shaftBaseY + L.towerShaftH - 0.10 * S, ladderZ - 0.08 * S], 0.028 * S, matHardware, { parent: animGroup, embed: 0.02 * S });
        }

        const cabBaseY = shaftBaseY + L.towerShaftH - 0.06 * S;
        const cabFloor = makeMesh('atc_cab_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.24 * S, L.cabD, 0.05 * S, 2, smoothVal)), matDarkSteel);
        cabFloor.position.set(L.towerX + 0.12 * S, cabBaseY + 0.12 * S, L.towerZ + 0.10 * S);
        animGroup.add(cabFloor);

        const cabCore = markNamedPart(makeMesh('atc_cab_core', makeRoundedBox(L.cabW * 0.76, L.cabH * 0.74, L.cabD * 0.76, 0.05 * S, 2, smoothVal), matArmor));
        cabCore.position.set(L.towerX + 0.12 * S, cabBaseY + 0.24 * S + L.cabH * 0.37, L.towerZ + 0.10 * S);
        animGroup.add(cabCore);

        const cabGlass = makeMesh('atc_cab_windows', makeRoundedBox(L.cabW * 0.90, L.cabH * 0.58, L.cabD * 0.90, 0.06 * S, 2, smoothVal, 1.06), matGlass, false);
        cabGlass.position.set(L.towerX + 0.12 * S, cabBaseY + 0.24 * S + L.cabH * 0.38, L.towerZ + 0.10 * S);
        animGroup.add(cabGlass);

        const mullionGeo = makeRoundedBox(0.11 * S, L.cabH * 0.72, 0.11 * S, 0.02 * S, 1, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`atc_cab_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matDarkSteel);
                m.position.set(L.towerX + 0.12 * S + sx * L.cabW * 0.43, cabBaseY + 0.24 * S + L.cabH * 0.38, L.towerZ + 0.10 * S + sz * L.cabD * 0.43);
                animGroup.add(m);
            }
        }
        mullionGeo.dispose();

        const cabRoofY = cabBaseY + 0.24 * S + L.cabH * 0.74;
        const cabRoof = markNamedPart(makeMesh('atc_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.28 * S, 0.24 * S, L.cabD + 0.28 * S, 0.06 * S, 2, smoothVal, 0.92)), matDarkSteel));
        cabRoof.position.set(L.towerX + 0.12 * S, cabRoofY + 0.10 * S, L.towerZ + 0.10 * S);
        animGroup.add(cabRoof);

        const radarPedestalY = cabRoofY + 0.20 * S;
        const radarBase = makeMesh('atc_radar_pedestal', makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.05 * S, 1, smoothVal, 0.84), matArmor);
        radarBase.position.set(L.towerX + 0.12 * S, radarPedestalY + 0.22 * S, L.towerZ + 0.10 * S);
        animGroup.add(radarBase);

        // Rotating Radar Dish Pivot (Zeroed Rest Pose + Idle Spin)
        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [L.towerX + 0.12 * S, radarPedestalY + 0.56 * S, L.towerZ + 0.10 * S], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y' }
        });
        const radarHub = markNamedPart(makeMesh('atc_radar_hub', makeRoundedBox(0.32 * S, 0.28 * S, 0.36 * S, 0.04 * S, 1, smoothVal), matDarkSteel));
        radarPivot.add(radarHub);

        const dishGeo = makeCurvedPatch(L.rRadarDish * 2.1, L.rRadarDish * 1.15, 0.07 * S, 0.52, 0.28, { segX: 8, segY: 5, oval: 0.78 });
        const dishMesh = markNamedPart(makeMesh('atc_radar_dish', dishGeo, matHardware));
        dishMesh.position.set(0, 0.12 * S, 0.16 * S);
        dishMesh.rotation.x = -0.22;
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        makeStrutBetween('atc_radar_feed_arm', [0, 0.08 * S, 0.14 * S], [0, 0.22 * S, 0.62 * S], 0.028 * S, matDarkSteel, { parent: radarPivot, embed: 0.02 * S });
        const feedHorn = makeMesh('atc_radar_feed_horn', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, smoothVal), matBeacon, false);
        feedHorn.position.set(0, 0.22 * S, 0.64 * S);
        radarPivot.add(feedHorn);

        // Side Aviation Beacon Mast on Cab Roof
        const mastX = L.towerX - L.cabW * 0.34;
        const mastZ = L.towerZ - L.cabD * 0.30;
        makeStrutBetween('atc_beacon_mast', [mastX, cabRoofY + 0.16 * S, mastZ], [mastX, cabRoofY + 1.42 * S, mastZ], [0.045 * S, 0.025 * S], matHardware, { parent: animGroup, embed: 0.03 * S });
        const spireBeacon = makeMesh('atc_aviation_beacon', new THREE.SphereGeometry(0.12 * S, 10, 8), matAmberGlow, false);
        spireBeacon.position.set(mastX, cabRoofY + 1.48 * S, mastZ);
        animGroup.add(spireBeacon);

        addCollider({
            name: 'col_atc_tower', type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [L.towerX + 0.06 * S, (cabRoofY + 0.40 * S) * 0.5, L.towerZ + 0.05 * S],
            halfExtents: [L.cabW * 0.54, (cabRoofY + 0.40 * S) * 0.5, L.cabD * 0.54]
        });
    }

    // ---- HERO ASYMMETRY 2: Twin Rear Blast Deflectors & Right Fuel/Telemetry Depot ----
    if (hasBlastDeflectors) {
        const defZ = -(L.rDeck * 0.80);
        const defGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 1.05 * S, 0.18 * S, 0.04 * S, 2, smoothVal));
        const defFootGeo = makeRoundedBox(1.58 * S, 0.18 * S, 0.44 * S, 0.03 * S, 1, smoothVal);
        for (const [di, dx] of [[1, -0.45 * S], [2, 1.32 * S]]) {
            const foot = makeMesh(`pad_deflector_foot_${di}`, defFootGeo, matDarkSteel);
            foot.position.set(dx, L.deckTopY + 0.08 * S, defZ);
            const shield = markNamedPart(makeMesh(`pad_blast_deflector_${di}`, defGeo, matArmor));
            shield.position.set(dx, L.deckTopY + 0.52 * S, defZ - 0.16 * S);
            shield.rotation.x = -0.46;
            animGroup.add(foot, shield);
            for (const sx of [-0.52 * S, 0.52 * S]) {
                makeStrutBetween(`pad_deflector_strut_${di}_${sx > 0 ? 'l' : 'r'}`, [dx + sx, L.deckTopY + 0.06 * S, defZ - 0.52 * S], [dx + sx, L.deckTopY + 0.68 * S, defZ - 0.26 * S], 0.042 * S, matHardware, { parent: animGroup, embed: 0.03 * S });
            }
        }
        defGeo.dispose();
        defFootGeo.dispose();

        // Right-side Fuel Tanks & Telemetry Kiosk seated solidly on right deck apron
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5],
            [L.rTank * 0.72, -L.tankLen * 0.46],
            [L.rTank, -L.tankLen * 0.36],
            [L.rTank, L.tankLen * 0.36],
            [L.rTank * 0.72, L.tankLen * 0.46],
            [0, L.tankLen * 0.5]
        ], 12);
        tankGeo.rotateX(Math.PI * 0.5);

        const saddleGeo = makeRoundedBox(L.rTank * 2.1, 0.24 * S, 0.18 * S, 0.03 * S, 1, smoothVal);
        const fuelTank = markNamedPart(makeMesh('pad_fuel_tank_main', tankGeo, matHazard));
        fuelTank.position.set(L.depotX, L.deckTopY + L.rTank + 0.14 * S, L.depotZ);
        animGroup.add(fuelTank);
        tankGeo.dispose();

        for (const dz of [-0.46 * S, 0.46 * S]) {
            const sad = makeMesh(`pad_tank_saddle_${dz > 0 ? 'f' : 'b'}`, saddleGeo, matDarkSteel);
            sad.position.set(L.depotX, L.deckTopY + 0.12 * S, L.depotZ + dz);
            animGroup.add(sad);
        }
        saddleGeo.dispose();

        const kiosk = markNamedPart(makeMesh('pad_telemetry_kiosk', makeRecessedPanel(0.56 * S, 1.12 * S, 0.44 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '-x' }), matDarkSteel));
        kiosk.position.set(L.depotX - 0.08 * S, L.deckTopY + 0.56 * S, L.depotZ + 1.18 * S);
        animGroup.add(kiosk);

        const screenMat = makeCanvasDecal('mat_pad_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = beaconHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = beaconHex;
            ctx2d.font = 'bold 36px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LZ-01 READY', 28, 64, w - 56);
            ctx2d.fillStyle = '#4ADE80';
            ctx2d.fillRect(28, 96, (w - 56) * 0.82, 24);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.fillRect(28, 138, (w - 56) * 0.64, 24);
            ctx2d.fillStyle = '#D8E0E8';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('FUEL: 94%', 28, 206, w - 56);
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
            nightEmissive: beaconHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('pad_kiosk_screen', kiosk, screenMat, [0.32 * S, 0.36 * S], {
            face: '-x', insideRecess: true, recessDepth: 0.08 * S, offsetUV: [0, 0.24 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Rubber fuel hose bridging tank to kiosk
        makeStrutBetween('pad_fuel_hose', [L.depotX, L.deckTopY + 0.26 * S, L.depotZ + L.tankLen * 0.44], [L.depotX - 0.04 * S, L.deckTopY + 0.26 * S, L.depotZ + 0.98 * S], 0.045 * S, matRubber, { parent: animGroup, embed: 0.03 * S });

        addCollider({
            name: 'col_blast_deflectors', type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [0.44 * S, L.deckTopY + 0.52 * S, defZ - 0.16 * S],
            halfExtents: [1.72 * S, 0.56 * S, 0.45 * S]
        });
    }

    // ---- SOCKETS & COLLIDERS ----
    addSocket('front_entry', animGroup, [0, 0, rampCenterZ + L.rampLen * 0.52], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + L.padLiftH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasBlastDeflectors) {
        addSocket('pipe_port_1', animGroup, [L.depotX + L.rTank + 0.04 * S, L.deckTopY + L.rTank + 0.14 * S, L.depotZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    }

    addCollider({
        name: 'col_pad_main_deck', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.deckTopY + L.padLiftH) * 0.5, 0],
        halfExtents: [L.rPlinthBot * 0.92, (L.deckTopY + L.padLiftH) * 0.5, L.rPlinthBot * 0.92]
    });
    addCollider({
        name: 'col_pad_ramp', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.deckTopY * 0.48, rampCenterZ],
        rot: [L.rampPitch, 0, 0],
        halfExtents: [L.rampW * 0.54, 0.16 * S, L.rampLen * 0.52]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}