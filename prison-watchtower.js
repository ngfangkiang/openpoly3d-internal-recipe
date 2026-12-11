// Asset: prison_watchtower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: Armored concrete-and-steel penitentiary watchtower with cantilevered catwalk and 360-degree rotating searchlight turret.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Sockets: front_entry, roof_mount, turret_muzzle.

export const meta = {
    id: 'prison_watchtower',
    name: 'Prison Watchtower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_tower', 'rotating_searchlight', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['prison', 'watchtower', 'tower', 'security', 'guardhouse', 'searchlight', 'concrete', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_steel', options: ['concrete_steel', 'hazard_penitentiary', 'olive_compound'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.6 },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.4 },
        hasBarbedWireAndHorn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Concrete Steel Tower',
            values: { colorway: 'concrete_steel', accentColor: '', towerHeight: 6.4, footprintWidth: 3.0, hasBarbedWireAndHorn: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Yard Post',
            values: { colorway: 'concrete_steel', accentColor: '', towerHeight: 5.2, footprintWidth: 2.6, hasBarbedWireAndHorn: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Maximum Security Spire',
            values: { colorway: 'hazard_penitentiary', accentColor: '', towerHeight: 7.6, footprintWidth: 3.4, hasBarbedWireAndHorn: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Alert',
            values: { colorway: 'concrete_steel', accentColor: '#FF9E2C', towerHeight: 7.0, footprintWidth: 3.0, hasBarbedWireAndHorn: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Compound Outpost',
            values: { colorway: 'olive_compound', accentColor: '#FF4A3D', towerHeight: 5.8, footprintWidth: 3.4, hasBarbedWireAndHorn: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['prison_perimeter_wall', 'prison_cell_gate', 'armored_guard_van', 'security_floodlight_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_steel', 'hazard_penitentiary', 'olive_compound'], 'concrete_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.6, 6.4);
    const footprintWidth = clamp(options.footprintWidth, 2.6, 3.4, 3.0);
    const hasBarbedWireAndHorn = options.hasBarbedWireAndHorn !== undefined ? Boolean(options.hasBarbedWireAndHorn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, footprintWidth, hasBarbedWireAndHorn, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_steel: {
            concrete: '#828A94', concreteDark: '#5C646E', steel: '#46505C',
            iron: '#2E343D', hazard: '#E8A825', windowGlow: '#FFAE42', beam: '#FFF3C4', beacon: '#FF3B30'
        },
        hazard_penitentiary: {
            concrete: '#7A7E85', concreteDark: '#4E5259', steel: '#3A4048',
            iron: '#252930', hazard: '#E86A1F', windowGlow: '#FF9E2C', beam: '#FFE8A3', beacon: '#FF2D20'
        },
        olive_compound: {
            concrete: '#7F8578', concreteDark: '#555C50', steel: '#4A5648',
            iron: '#2D342C', hazard: '#D9A732', windowGlow: '#FFB84D', beam: '#FFF0B8', beacon: '#FF4A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_steel;
    const beamHex = resolveHex(accentColor, pal.beam);
    const winHex = resolveHex(accentColor, pal.windowGlow);
    const beaconHex = pal.beacon;

    const plinthH = 0.28 * S;
    const baseH = 1.24 * S;
    const deckH = 0.22 * S;
    const cabinH = 1.56 * S;
    const roofH = 0.28 * S;
    const turretPedH = 0.30 * S;
    const shaftH = Math.max(1.8 * S, towerHeight * S - (plinthH + baseH + deckH + cabinH + roofH + turretPedH));

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH,
        plinthD: (footprintWidth + 1.05) * S,
        baseW: (footprintWidth * 0.92) * S,
        baseH,
        baseD: (footprintWidth * 0.92) * S,
        shaftW: (footprintWidth * 0.72) * S,
        shaftH,
        shaftD: (footprintWidth * 0.72) * S,
        shaftTaper: 0.90,
        deckW: (footprintWidth + 0.78) * S,
        deckH,
        deckD: (footprintWidth + 0.78) * S,
        parapetH: 0.88 * S,
        cabinW: (footprintWidth * 0.76) * S,
        cabinH,
        cabinD: (footprintWidth * 0.76) * S,
        roofW: (footprintWidth + 0.56) * S,
        roofH,
        roofD: (footprintWidth + 0.56) * S,
        turretPedH,
        rTurretPed: 0.42 * S,
        rSearchDrum: 0.28 * S,
        drumLen: 0.56 * S
    });

    const baseBotY = L.plinthH - 0.02 * S;
    const shaftBotY = baseBotY + L.baseH - 0.04 * S;
    const deckBotY = shaftBotY + L.shaftH - 0.04 * S;
    const deckTopY = deckBotY + L.deckH;
    const cabinBotY = deckTopY - 0.02 * S;
    const roofBotY = cabinBotY + L.cabinH - 0.03 * S;
    const roofTopY = roofBotY + L.roofH;
    const yawPivotY = roofTopY + L.turretPedH - 0.01 * S;

    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_wt_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wt_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matHazard = makeMat('mat_wt_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matWindowGlow = makeMat('mat_wt_window_glow', 'emissive_core', {
        color: winHex, roughness: 0.16, metalness: 0.05,
        emissive: winHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: winHex, dayEmissiveIntensity: 0.18,
        nightEmissive: winHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSearchlight = makeMat('mat_wt_searchlight', 'emissive_core', {
        color: beamHex, roughness: 0.10, metalness: 0.10,
        emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: beamHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beamHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_wt_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_steel;
        const bHex = rHex(applied.accentColor, p.beam);
        const wHex = rHex(applied.accentColor, p.windowGlow);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_concrete_dark) matByName.mat_wt_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_wt_steel) matByName.mat_wt_steel.color.set(p.steel);
        if (matByName.mat_wt_iron) matByName.mat_wt_iron.color.set(p.iron);
        if (matByName.mat_wt_hazard) matByName.mat_wt_hazard.color.set(p.hazard);
        if (matByName.mat_wt_window_glow) {
            matByName.mat_wt_window_glow.color.set(wHex);
            setDayEmissive(matByName.mat_wt_window_glow, wHex, 0.18);
            setNightEmissive(matByName.mat_wt_window_glow, wHex, 1.35);
        }
        if (matByName.mat_wt_searchlight) {
            matByName.mat_wt_searchlight.color.set(bHex);
            setDayEmissive(matByName.mat_wt_searchlight, bHex, 0.35);
            setNightEmissive(matByName.mat_wt_searchlight, bHex, 1.85);
        }
        if (matByName.mat_wt_beacon) {
            matByName.mat_wt_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_wt_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_wt_beacon, p.beacon, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcreteDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseBunker = markNamedPart(makeMesh('watchtower_base_bunker', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.07 * S, 2, 2.45, 0.92), matConcrete));
    baseBunker.position.set(0, baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseBunker);

    const baseCap = makeMesh('watchtower_base_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.95, 0.14 * S, L.baseD * 0.95, 0.04 * S, 2, 2.5)), matConcreteDark);
    baseCap.position.set(0, baseBotY + L.baseH - 0.05 * S, 0);
    animGroup.add(baseCap);

    const shaftMesh = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper), matConcrete));
    shaftMesh.position.set(0, shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const midCollarY = shaftBotY + L.shaftH * 0.5;
    const midScale = 1 - (1 - L.shaftTaper) * 0.5;
    const midCollar = makeMesh('watchtower_mid_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * midScale + 0.14 * S, 0.18 * S, L.shaftD * midScale + 0.14 * S, 0.03 * S, 2, 2.55)), matSteel);
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.shaftH + L.baseH * 0.65, 0.22 * S, 0.03 * S, 1, 2.55, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`shaft_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcreteDark);
            b.position.set(sx * (L.shaftW * 0.46), baseBotY + L.baseH * 0.35 + (L.shaftH + L.baseH * 0.65) * 0.5, sz * (L.shaftD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const hatchH = 1.02 * S, hatchW = 0.82 * S, hatchD = 0.24 * S;
    const hatchBotY = baseBotY + 0.06 * S;
    const zBaseAtHatch = L.baseD * 0.5 * (1 - 0.08 * ((hatchBotY - baseBotY) / L.baseH));
    const frontHatch = markNamedPart(makeMesh('watchtower_access_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.09 * S, 0.14 * S, 0.018 * S), matSteel));
    frontHatch.position.set(0, hatchBotY + hatchH * 0.5, zBaseAtHatch + 0.08 * S);
    animGroup.add(frontHatch);

    const hatchHandle = makeMesh('hatch_handle_bar', makeRoundedBox(0.05 * S, 0.26 * S, 0.07 * S, 0.012 * S, 1, 2.6), matIron);
    hatchHandle.position.set(0.20 * S, hatchBotY + hatchH * 0.5, zBaseAtHatch + 0.12 * S);
    animGroup.add(hatchHandle);

    const hazardDecalMat = makeCanvasDecal('mat_wt_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 28, 96);
            ctx2d.lineTo(i - 60, 96);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.52, w * 0.88);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AUTHORIZED ONLY', w * 0.5, h * 0.78, w * 0.88);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('hatch_warning_decal', frontHatch, hazardDecalMat, [0.54 * S, 0.62 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.52 * S], [0.095 * S, 0.58 * S], [0, 0.60 * S]
    ], 12);
    const bollardBandGeo = new THREE.CylinderGeometry(0.116 * S, 0.116 * S, 0.10 * S, 12);
    const bollardMaxX = L.plinthW * 0.5 - 0.18 * S;
    const bollardMaxZ = L.plinthD * 0.5 - 0.18 * S;
    for (const [bi, bx, bz] of [[1, -bollardMaxX, bollardMaxZ], [2, -bollardMaxX, bollardMaxZ - 0.72 * S]]) {
        const bol = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matIron);
        bol.position.set(bx, L.plinthH - 0.02 * S, bz);
        const band = makeMesh(`plinth_bollard_band_${bi}`, bollardBandGeo, matHazard);
        band.position.set(bx, L.plinthH + 0.40 * S, bz);
        animGroup.add(bol, band);
    }
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    const ladderZBot = -(L.baseD * 0.5 + 0.12 * S);
    const ladderZTop = -(L.shaftD * 0.5 * L.shaftTaper + 0.24 * S);
    const ladderTopY = deckTopY + 0.14 * S;
    for (const sx of [-1, 1]) {
        const lx = sx * 0.22 * S;
        makeStrutBetween(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, [lx, L.plinthH, ladderZBot], [lx, ladderTopY, ladderZTop], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = 8;
    for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.6) / (rungCount + 0.4);
        const ry = L.plinthH + t * (ladderTopY - L.plinthH - 0.16 * S);
        const rz = ladderZBot + t * (ladderZTop - ladderZBot);
        makeStrutBetween(`ladder_rung_${i + 1}`, [-0.22 * S, ry, rz], [0.22 * S, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }
    for (let h = 0; h < 3; h++) {
        const t = 0.36 + h * 0.24;
        const hy = L.plinthH + t * (ladderTopY - L.plinthH);
        const hz = ladderZBot + t * (ladderZTop - ladderZBot);
        const hoopPts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = Math.PI * (k / 8);
            hoopPts.push([Math.cos(ang) * 0.28 * S, hy, hz - Math.sin(ang) * 0.34 * S]);
        }
        const hoop = makeMesh(`ladder_cage_hoop_${h + 1}`, makeTaperedTube(hoopPts, 0.018 * S, 10, 6), matIron);
        animGroup.add(hoop);
    }

    const deckSlab = markNamedPart(makeMesh('watchtower_gallery_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)), matConcreteDark));
    deckSlab.position.set(0, deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const corbelBotY = deckBotY - 0.88 * S;
    const shaftTopHalfX = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.78);
    const shaftTopHalfZ = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * 0.78);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (shaftTopHalfX - 0.04 * S), corbelBotY, sz * (shaftTopHalfZ - 0.04 * S)],
                [sx * (L.deckW * 0.44), deckBotY + 0.04 * S, sz * (L.deckD * 0.44)],
                [0.08 * S, 0.065 * S], matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    const railX = L.deckW * 0.47, railZ = L.deckD * 0.47;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.parapetH, 0.11 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matSteel);
            p.position.set(sx * railX, deckTopY + L.parapetH * 0.5 - 0.02 * S, sz * railZ);
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const kickH = 0.44 * S;
    const kickY = deckTopY + kickH * 0.5 - 0.01 * S;
    const frontKick = markNamedPart(makeMesh('parapet_kick_f', makeRoundedBox(L.deckW - 0.24 * S, kickH, 0.09 * S, 0.016 * S, 1, 2.6), matConcrete));
    frontKick.position.set(0, kickY, railZ);
    const backKick = makeMesh('parapet_kick_b', makeRoundedBox(L.deckW - 0.24 * S, kickH, 0.09 * S, 0.016 * S, 1, 2.6), matConcrete);
    backKick.position.set(0, kickY, -railZ);
    const leftKick = makeMesh('parapet_kick_l', makeRoundedBox(0.09 * S, kickH, L.deckD - 0.24 * S, 0.016 * S, 1, 2.6), matConcrete);
    leftKick.position.set(railX, kickY, 0);
    const rightKick = makeMesh('parapet_kick_r', makeRoundedBox(0.09 * S, kickH, L.deckD - 0.24 * S, 0.016 * S, 1, 2.6), matConcrete);
    rightKick.position.set(-railX, kickY, 0);
    animGroup.add(frontKick, backKick, leftKick, rightKick);

    const railTopY = deckTopY + L.parapetH - 0.05 * S;
    const railMidY = deckTopY + L.parapetH * 0.66;
    for (const [ry, tag] of [[railTopY, 'top'], [railMidY, 'mid']]) {
        makeStrutBetween(`rail_${tag}_f`, [-railX, ry, railZ], [railX, ry, railZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rail_${tag}_b`, [-railX, ry, -railZ], [railX, ry, -railZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rail_${tag}_l`, [railX, ry + 0.008 * S, -railZ], [railX, ry + 0.008 * S, railZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rail_${tag}_r`, [-railX, ry + 0.008 * S, -railZ], [-railX, ry + 0.008 * S, railZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const placardMat = makeCanvasDecal('mat_wt_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TOWER 04', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.14 });
    mountSurfaceDecal('parapet_id_placard', frontKick, placardMat, [1.28 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const cabinMesh = markNamedPart(makeMesh('watchtower_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.45, 0.96), matConcrete));
    cabinMesh.position.set(0, cabinBotY + L.cabinH * 0.5, 0);
    animGroup.add(cabinMesh);

    const winY = cabinBotY + L.cabinH * 0.62;
    const winW = L.cabinW * 0.74, winH = 0.68 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
    const winPaneGeo = makeRoundedBox(winW - 0.16 * S, winH - 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const cabinTaperAtWin = 1 - 0.04 * 0.62;
    for (const [tag, wx, wz, ry] of [
        ['f', 0, L.cabinD * 0.5 * cabinTaperAtWin + 0.02 * S, 0],
        ['b', 0, -(L.cabinD * 0.5 * cabinTaperAtWin + 0.02 * S), Math.PI],
        ['l', L.cabinW * 0.5 * cabinTaperAtWin + 0.02 * S, 0, Math.PI * 0.5],
        ['r', -(L.cabinW * 0.5 * cabinTaperAtWin + 0.02 * S), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`cabin_window_frame_${tag}`, winFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wp = makeMesh(`cabin_window_pane_${tag}`, winPaneGeo, matWindowGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wp.rotation.y = ry;
        animGroup.add(wf, wp);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();

    const roofEave = markNamedPart(makeMesh('watchtower_roof_eave', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH * 0.55, L.roofD, 0.04 * S, 2, 2.5)), matSteel));
    roofEave.position.set(0, roofBotY + L.roofH * 0.275, 0);
    const roofCap = markNamedPart(makeMesh('watchtower_roof_cap', makeRoundedBox(L.roofW * 0.88, L.roofH * 0.55, L.roofD * 0.88, 0.05 * S, 2, 2.45, 0.84), matConcreteDark));
    roofCap.position.set(0, roofBotY + L.roofH * 0.72, 0);
    animGroup.add(roofEave, roofCap);

    const turretPedGeo = makeLatheProfile([
        [0, 0], [L.rTurretPed * 1.18, 0], [L.rTurretPed * 1.12, L.turretPedH * 0.35],
        [L.rTurretPed, L.turretPedH * 0.85], [L.rTurretPed * 0.92, L.turretPedH], [0, L.turretPedH]
    ], 16);
    const turretPed = markNamedPart(makeMesh('turret_pedestal', turretPedGeo, matSteel));
    turretPed.position.set(0, roofTopY - 0.02 * S, 0);
    animGroup.add(turretPed);
    turretPedGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
    }));

    const yokeBase = makeMesh('searchlight_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.11 * S, 0.46 * S, 0.024 * S, 2, 2.5)), matIron);
    yokeBase.position.set(0, 0.055 * S, 0);
    turretYawPivot.add(yokeBase);

    const trunnionLocalY = 0.44 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.44 * S, 0.16 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`searchlight_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matSteel);
        arm.position.set(sx * 0.33 * S, 0.26 * S, 0);
        turretYawPivot.add(arm);
    }
    yokeArmGeo.dispose();

    const rearPowerPack = makeMesh('turret_power_pack', makeRoundedBox(0.38 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5), matHazard);
    rearPowerPack.position.set(0, 0.16 * S, -0.24 * S);
    turretYawPivot.add(rearPowerPack);

    const beaconMast = makeMesh('turret_beacon_mast', makeRoundedBox(0.05 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.6), matIron);
    beaconMast.position.set(0, 0.36 * S, -0.24 * S);
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.052 * S, 0.10 * S], [0, 0.12 * S]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('turret_warning_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, 0.46 * S, -0.24 * S);
    turretYawPivot.add(beaconMast, beaconDome);
    beaconDomeGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, trunnionLocalY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-25, 38] }
    }));
    const searchlightOff = makeOffsetGroup(barrelPitchPivot, 'searchlight_aim_offset', { rot: [0.22, 0, 0] });

    const rDrum = L.rSearchDrum;
    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.55],
        [rDrum * 0.58, -L.drumLen * 0.55],
        [rDrum * 0.86, -L.drumLen * 0.38],
        [rDrum * 0.94, -L.drumLen * 0.08],
        [rDrum * 1.06, L.drumLen * 0.36],
        [rDrum * 1.10, L.drumLen * 0.45],
        [rDrum * 0.96, L.drumLen * 0.45],
        [rDrum * 0.88, L.drumLen * 0.24],
        [0, L.drumLen * 0.20]
    ], 18);
    const drumMesh = markNamedPart(makeMesh('searchlight_drum', drumGeo, matSteel));
    drumMesh.rotation.x = Math.PI * 0.5;
    searchlightOff.add(drumMesh);
    drumGeo.dispose();

    const finGeo = makeRoundedBox(0.03 * S, 0.08 * S, 0.24 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`searchlight_cooling_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(Math.cos(ang) * rDrum * 0.90, Math.sin(ang) * rDrum * 0.90, -0.06 * S);
        fin.rotation.z = ang;
        searchlightOff.add(fin);
    }
    finGeo.dispose();

    const reflectorGeo = new THREE.CylinderGeometry(rDrum * 0.88, rDrum * 0.55, 0.06 * S, 16);
    const reflectorMesh = markNamedPart(makeMesh('searchlight_lens_core', reflectorGeo, matSearchlight, false));
    reflectorMesh.rotation.x = Math.PI * 0.5;
    reflectorMesh.position.set(0, 0, L.drumLen * 0.30);
    searchlightOff.add(reflectorMesh);
    reflectorGeo.dispose();

    const glassLensGeo = makeLatheProfile([
        [0, 0.07 * S], [rDrum * 0.65, 0.05 * S], [rDrum * 0.94, 0], [0, 0]
    ], 16);
    const glassLens = makeMesh('searchlight_lens_glass', glassLensGeo, matGlass, false);
    glassLens.rotation.x = Math.PI * 0.5;
    glassLens.position.set(0, 0, L.drumLen * 0.41);
    searchlightOff.add(glassLens);
    glassLensGeo.dispose();

    const topHandle = makeMesh('searchlight_aim_handle', makeRoundedBox(0.24 * S, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.6), matHazard);
    topHandle.position.set(0, rDrum + 0.07 * S, -0.04 * S);
    searchlightOff.add(topHandle);

    if (hasBarbedWireAndHorn) {
        const wireY = railTopY + 0.11 * S;
        const wireHalfX = railX + 0.08 * S;
        const wireHalfZ = railZ + 0.08 * S;
        const rWireCoil = 0.11 * S;
        const wireSegments = [
            ['f', -wireHalfX + 0.18 * S, wireHalfZ, wireHalfX - 0.18 * S, wireHalfZ, 'x'],
            ['b', -wireHalfX + 0.18 * S, -wireHalfZ, wireHalfX - 0.18 * S, -wireHalfZ, 'x'],
            ['l', wireHalfX, -wireHalfZ + 0.18 * S, wireHalfX, wireHalfZ - 0.18 * S, 'z'],
            ['r', -wireHalfX, -wireHalfZ + 0.18 * S, -wireHalfX, wireHalfZ - 0.18 * S, 'z']
        ];
        for (const [tag, x0, z0, x1, z1, axis] of wireSegments) {
            const pts = [];
            const steps = 28;
            const turns = 6;
            for (let k = 0; k <= steps; k++) {
                const u = k / steps;
                const ang = u * Math.PI * 2 * turns;
                const cx = x0 + (x1 - x0) * u;
                const cz = z0 + (z1 - z0) * u;
                if (axis === 'x') {
                    pts.push([cx, wireY + Math.sin(ang) * rWireCoil, cz + Math.cos(ang) * rWireCoil]);
                } else {
                    pts.push([cx + Math.cos(ang) * rWireCoil, wireY + Math.sin(ang) * rWireCoil, cz]);
                }
            }
            const coil = makeMesh(`razor_wire_${tag}`, makeTaperedTube(pts, 0.014 * S, 28, 5), matIron);
            animGroup.add(coil);
        }

        const hornY = roofBotY - 0.12 * S;
        const hornBaseX = L.cabinW * 0.5 + 0.16 * S;
        const hornBaseZ = L.cabinD * 0.36;
        makeStrutBetween('pa_horn_bracket', [L.cabinW * 0.44, hornY, hornBaseZ], [hornBaseX + 0.06 * S, hornY, hornBaseZ + 0.08 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const hornGeo = makeLatheProfile([
            [0, -0.14 * S], [0.055 * S, -0.14 * S], [0.065 * S, -0.02 * S],
            [0.14 * S, 0.18 * S], [0.155 * S, 0.22 * S], [0.12 * S, 0.22 * S], [0, 0.02 * S]
        ], 14);
        const hornMesh = markNamedPart(makeMesh('pa_loudspeaker_horn', hornGeo, matHazard));
        hornMesh.position.set(hornBaseX + 0.06 * S, hornY - 0.02 * S, hornBaseZ + 0.12 * S);
        hornMesh.rotation.set(Math.PI * 0.56, 0, -0.28);
        animGroup.add(hornMesh);
        hornGeo.dispose();

        const boxX = L.shaftW * 0.5 * 0.96 + 0.08 * S;
        const boxY = shaftBotY + 0.65 * S;
        const breakerBox = markNamedPart(makeMesh('shaft_breaker_box', makeRecessedPanel(0.18 * S, 0.62 * S, 0.48 * S, 0.05 * S, 0.06 * S, 0.012 * S, { upAxis: '+x' }), matSteel));
        breakerBox.position.set(boxX, boxY, 0.08 * S);
        animGroup.add(breakerBox);

        const conduitPts = [
            [boxX, boxY + 0.26 * S, 0.08 * S],
            [boxX + 0.02 * S, midCollarY, 0.08 * S],
            [L.shaftW * 0.5 * L.shaftTaper + 0.05 * S, deckBotY + 0.04 * S, 0.08 * S]
        ];
        const conduit = makeMesh('shaft_power_conduit', makeTaperedTube(conduitPts, 0.032 * S, 12, 6), matIron);
        animGroup.add(conduit);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.baseD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.02 * S, -L.roofD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', searchlightOff, [0, 0, L.drumLen * 0.48], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, baseBunker, shaftMesh], { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckSlab, cabinMesh, roofEave, roofCap], { name: 'col_watchtower_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}