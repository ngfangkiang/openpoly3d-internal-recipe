// Asset: celestial_astrolabe | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal observatory plinth -> brass fluted column & twin meridian cradle -> 2-4 concentric rotating armillary rings + solar astral core + external clockwork drive gear.

export const meta = {
    id: 'celestial_astrolabe',
    name: 'Celestial Astrolabe',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'celestial_orrery', 'pipe_ports'],
    sceneTags: ['astrolabe', 'celestial', 'armillary', 'observatory', 'steampunk', 'brass', 'orrery', 'astronomy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'obsidian_silver', 'verdigris_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOrrerySatellites: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Armillary', values: { colorway: 'royal_brass', accentColor: '', ringCount: 3, hasOrrerySatellites: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Meridian Sphere', values: { colorway: 'obsidian_silver', accentColor: '', ringCount: 2, hasOrrerySatellites: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Ring Orrery', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', ringCount: 4, hasOrrerySatellites: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlit Observatory Mode', values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', ringCount: 3, hasOrrerySatellites: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Verdigris 4-Ring Frame', values: { colorway: 'verdigris_copper', accentColor: '#FF3B6B', ringCount: 4, hasOrrerySatellites: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['brass_observatory_telescope', 'clockwork_orrery_table', 'aether_compass_pedestal', 'steampunk_chronometer_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'obsidian_silver', 'verdigris_copper'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasOrrerySatellites = options.hasOrrerySatellites !== undefined ? Boolean(options.hasOrrerySatellites) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringCount, hasOrrerySatellites, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_brass: { brass: '#D4A24C', iron: '#3A414A', wood: '#6E4726', stone: '#363C46', copper: '#B86B43', glow: '#FF9E2C', planetA: '#2F6FD6', planetB: '#E2C285' },
        obsidian_silver: { brass: '#C4D0DC', iron: '#282E38', wood: '#4A3A32', stone: '#252932', copper: '#8E9AA8', glow: '#00E5FF', planetA: '#5C7AEA', planetB: '#D8E2EC' },
        verdigris_copper: { brass: '#C78A52', iron: '#314D4A', wood: '#5A3A22', stone: '#3E4644', copper: '#4A8B7C', glow: '#FF3B6B', planetA: '#3B8C5A', planetB: '#E5B87A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ringCount,
        hasOrrerySatellites,
        plinthH: 0.14 * S,
        woodH: 0.13 * S,
        drumBaseY: 0.25 * S,
        drumH: 0.24 * S,
        drumMidY: 0.37 * S,
        drumTopY: 0.49 * S,
        rPlinth: 0.68 * S,
        rWood: 0.56 * S,
        rDrumBot: 0.44 * S,
        rDrumTop: 0.36 * S,
        colTopY: 0.86 * S,
        centerY: 1.54 * S,
        rCradle: 0.64 * S,
        rOuter: 0.54 * S,
        rOuterIn: 0.48 * S,
        rInner: 0.43 * S,
        rInnerIn: 0.38 * S,
        rEcliptic: 0.34 * S,
        rEclipticIn: 0.295 * S,
        rLunar: 0.25 * S,
        rLunarIn: 0.215 * S,
        rCore: 0.088 * S,
        rGlass: 0.118 * S,
        rGear: 0.135 * S
    });

    const makeCirclePts = (radius, segs, ccw = true) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (ccw ? 1 : -1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = ((i + 0.5) / 8) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const matStone = makeMat('mat_astro_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_astro_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04 });
    const matIron = makeMat('mat_astro_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matCopper = makeMat('mat_astro_copper', 'secondary_trim', { color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_astro_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrassSpinX = makeMat('mat_astro_brass_spin_x', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBrassSpinY = makeMat('mat_astro_brass_spin_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matBrassSpinZ = makeMat('mat_astro_brass_spin_z', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matPlanetA = makeMat('mat_astro_planet_a', 'primary_surface', { color: pal.planetA, roughness: 0.34, metalness: 0.16, aoAxis: 'radial_z' });
    const matPlanetB = makeMat('mat_astro_planet_b', 'cloth_accent', { color: pal.planetB, roughness: 0.46, metalness: 0.08, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_astro_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_astro_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_astro_stone) matByName.mat_astro_stone.color.set(p.stone);
        if (matByName.mat_astro_wood) matByName.mat_astro_wood.color.set(p.wood);
        if (matByName.mat_astro_iron) matByName.mat_astro_iron.color.set(p.iron);
        if (matByName.mat_astro_copper) matByName.mat_astro_copper.color.set(p.copper);
        for (const k of ['mat_astro_brass', 'mat_astro_brass_spin_x', 'mat_astro_brass_spin_y', 'mat_astro_brass_spin_z']) {
            if (matByName[k]) matByName[k].color.set(p.brass);
        }
        if (matByName.mat_astro_planet_a) matByName.mat_astro_planet_a.color.set(p.planetA);
        if (matByName.mat_astro_planet_b) matByName.mat_astro_planet_b.color.set(p.planetB);
        if (matByName.mat_astro_core_glow) {
            matByName.mat_astro_core_glow.color.set(g);
            setDayEmissive(matByName.mat_astro_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_astro_core_glow, g, 1.60);
        }
        if (matByName.mat_astro_starchart) {
            setDayEmissive(matByName.mat_astro_starchart, g, 0.22);
            setNightEmissive(matByName.mat_astro_starchart, g, 1.20);
        }
        if (matByName.mat_astro_vernier) {
            setDayEmissive(matByName.mat_astro_vernier, g, 0.20);
            setNightEmissive(matByName.mat_astro_vernier, g, 1.15);
        }
    });

    // 1. Stepped Octagonal Observatory Plinth
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('astro_stone_plinth', plinthBaseGeo, matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.16 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`astro_plinth_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(Math.cos(ang) * (L.rPlinth - 0.03 * S), 0.04 * S, Math.sin(ang) * (L.rPlinth - 0.03 * S));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plinthWoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rWood), L.woodH, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthWood = markNamedPart(makeMesh('astro_wood_tier', plinthWoodGeo, matWood));
    plinthWood.position.set(0, L.plinthH + L.woodH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthWood);
    plinthWoodGeo.dispose();

    const drumLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rDrumBot, 0],
        [L.rDrumBot, 0.04 * S],
        [L.rDrumBot - 0.03 * S, 0.06 * S],
        [L.rDrumTop + 0.02 * S, L.drumH - 0.04 * S],
        [L.rDrumTop, L.drumH],
        [0, L.drumH]
    ], lodSeg(24, 14));
    const drumHousing = markNamedPart(makeMesh('astro_instrument_drum', drumLatheGeo, matIron));
    drumHousing.position.set(0, L.drumBaseY, 0);
    animGroup.add(drumHousing);
    drumLatheGeo.dispose();

    // Top circular brass bezel + 512px Star Chart Decal
    const topBezelGeo = new THREE.TorusGeometry(L.rDrumTop - 0.018 * S, 0.018 * S, 8, lodSeg(28, 16));
    topBezelGeo.rotateX(Math.PI * 0.5);
    const topBezel = makeMesh('astro_starchart_bezel', topBezelGeo, matBrass);
    topBezel.position.set(0, L.drumTopY + 0.008 * S, 0);
    animGroup.add(topBezel);
    topBezelGeo.dispose();

    const matStarChart = makeCanvasDecal('mat_astro_starchart', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#141B29';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.66, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = i % 3 === 0 ? rad * 0.72 : rad * 0.82;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('N', cx, cy - rad * 0.78, 48);
        ctx2d.fillText('S', cx, cy + rad * 0.78, 48);
        ctx2d.fillText('E', cx + rad * 0.78, cy, 48);
        ctx2d.fillText('W', cx - rad * 0.78, cy, 48);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('astro_starchart_decal', drumHousing, matStarChart, [0.62 * S, 0.62 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side Flanged Aether-Conduit Ports (-X / +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.03 * S],
        [0.068 * S, 0.03 * S],
        [0.068 * S, 0.14 * S],
        [0.095 * S, 0.14 * S],
        [0.095 * S, 0.17 * S],
        [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`astro_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.37 * S, L.drumMidY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Front Vernier Calibration Gauge Bay (+Z, offset to -X side of front gear)
    const frontGaugeBox = makeMesh('astro_front_gauge_housing', makeRecessedPanel(0.20 * S, 0.18 * S, 0.10 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matIron);
    frontGaugeBox.position.set(-0.24 * S, L.drumMidY, 0.34 * S);
    frontGaugeBox.rotation.y = -0.45;
    animGroup.add(frontGaugeBox);

    const matVernier = makeCanvasDecal('mat_astro_vernier', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARC', cx, cy + h * 0.24, 96);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('astro_vernier_dial', frontGaugeBox, matVernier, [0.13 * S, 0.13 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: frontGaugeBox
    });

    // Back-3/4 Detail: Rear Clockwork Inspection Box & Twin Copper Feed Pipes (-Z)
    const rearBox = markNamedPart(makeMesh('astro_rear_gearbox', makeRecessedPanel(0.32 * S, 0.20 * S, 0.12 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matIron));
    rearBox.position.set(0, L.drumMidY, -0.37 * S);
    animGroup.add(rearBox);

    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.11 * S, L.plinthH + 0.04 * S, -0.46 * S],
            [sgn * 0.12 * S, L.drumMidY - 0.02 * S, -0.45 * S],
            [sgn * 0.10 * S, L.drumMidY + 0.02 * S, -0.36 * S]
        ], 0.022 * S, 12, 8);
        animGroup.add(makeMesh(`astro_rear_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matCopper));
        pipeGeo.dispose();
    }

    const windKnobGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.025 * S], [0.03 * S, 0.03 * S], [0.03 * S, 0.075 * S], [0, 0.075 * S]], 10);
    windKnobGeo.rotateX(-Math.PI * 0.5);
    const windKnob = makeMesh('astro_rear_winder', windKnobGeo, matBrass);
    windKnob.position.set(0, L.drumMidY, -0.41 * S);
    animGroup.add(windKnob);
    windKnobGeo.dispose();

    // Front External Clockwork Drive Gear (gear_pivot, Z-axis spin)
    const driveShaftGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.15 * S], [0, 0.15 * S]], 10);
    driveShaftGeo.rotateX(Math.PI * 0.5);
    const driveShaft = makeMesh('astro_drive_shaft', driveShaftGeo, matIron);
    driveShaft.position.set(0.08 * S, L.drumMidY, 0.30 * S);
    animGroup.add(driveShaft);
    driveShaftGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.08 * S, L.drumMidY, 0.43 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('astro_drive_gear', mainCogGeo, matBrassSpinZ)));
    mainCogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.036 * S], [0.048 * S, -0.036 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 10);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('astro_drive_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 2. Central Turned Brass Pedestal Column & Meridian Cradle Yoke
    const colGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.04 * S],
        [0.105 * S, 0.08 * S],
        [0.085 * S, 0.22 * S],
        [0.135 * S, 0.29 * S],
        [0.125 * S, 0.36 * S],
        [0.095 * S, 0.40 * S],
        [0, 0.40 * S]
    ], lodSeg(18, 12));
    const pedestalCol = markNamedPart(makeMesh('astro_pedestal_column', colGeo, matBrass));
    pedestalCol.position.set(0, L.drumTopY - 0.02 * S, 0);
    animGroup.add(pedestalCol);
    colGeo.dispose();

    const cradleNeckY = L.colTopY - 0.04 * S;
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.072 * S, -0.05 * S],
        [0.072 * S, 0.045 * S],
        [0.048 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * 0.05 * S, cradleNeckY, 0],
            [sgn * 0.36 * S, cradleNeckY + 0.07 * S, 0],
            [sgn * 0.58 * S, cradleNeckY + 0.32 * S, 0],
            [sgn * L.rCradle, L.centerY, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.055 * S, 0.048 * S, 0.044 * S, 0.046 * S], 18, 10, { profile: 'rect', aspect: 0.72 });
        animGroup.add(markNamedPart(makeMesh(`astro_cradle_arm_${tag}`, armGeo, matIron)));
        armGeo.dispose();

        const cap = makeMesh(`astro_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * L.rCradle, L.centerY, 0);
        animGroup.add(cap);

        makeStrutBetween(
            `astro_trunnion_pin_${tag}`,
            [sgn * (L.rCradle + 0.01 * S), L.centerY, 0],
            [sgn * (L.rOuter - 0.02 * S), L.centerY, 0],
            0.024 * S, matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
        );
    }
    trunnionCapGeo.dispose();

    // Hero Asymmetry: Side Sighting Eyepiece Scope mounted outside 360° ring sweep (+X side)
    const scopeOrigin = [0.76 * S, L.colTopY + 0.16 * S, 0.12 * S];
    makeStrutBetween('astro_eyepiece_bracket', [0.46 * S, cradleNeckY + 0.16 * S, 0], scopeOrigin, 0.022 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    const scopeGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.036 * S, -0.14 * S],
        [0.032 * S, 0.02 * S],
        [0.048 * S, 0.04 * S],
        [0.048 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 12);
    scopeGeo.rotateX(Math.PI * 0.5);
    const scopeTube = markNamedPart(makeMesh('astro_sighting_eyepiece', scopeGeo, matCopper));
    scopeTube.position.set(scopeOrigin[0], scopeOrigin[1], scopeOrigin[2]);
    scopeTube.rotation.set(-0.42, -0.25, 0);
    animGroup.add(scopeTube);
    scopeGeo.dispose();

    // 3. Concentric Articulated Armillary Rings (Centered at [0, L.centerY, 0])
    const ringSegs = lodSeg(36, 20);

    // Outer Meridian Ring (ring_outer_pivot, X-axis pitch)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.centerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 6, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rOuter, ringSegs, true), 0.042 * S, 0.008 * S,
        { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rOuterIn, ringSegs, false)] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('astro_outer_meridian_ring', outerRingGeo, matBrassSpinX)));
    outerRingGeo.dispose();

    const studGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) / 8) * Math.PI * 2;
        const stud = makeMesh(`astro_outer_degree_stud_${i + 1}`, studGeo, matCopper);
        stud.position.set(Math.cos(a) * (L.rOuter - 0.028 * S), Math.sin(a) * (L.rOuter - 0.028 * S), 0);
        stud.rotation.z = a;
        ringOuterPivot.add(stud);
    }
    studGeo.dispose();

    // Polar axis bridge pins from Outer Ring -> Inner Ring
    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `astro_polar_pin_${sy > 0 ? 'top' : 'bot'}`,
            [0, sy * (L.rOuter - 0.015 * S), 0],
            [0, sy * (L.rInner - 0.025 * S), 0],
            0.020 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: ringOuterPivot }
        );
    }

    // Inner Colure Ring (ring_inner_pivot, Y-axis yaw)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(L.rInner, ringSegs, true), 0.036 * S, 0.007 * S,
        { axis: 'x', bevelSegments: 1, holes: [makeCirclePts(L.rInnerIn, ringSegs, false)] }
    ));
    ringInnerPivot.add(markNamedPart(makeMesh('astro_inner_colure_ring', innerRingGeo, matBrassSpinY)));
    innerRingGeo.dispose();

    // Central polar spindle supporting Solar Core & Alidade
    makeStrutBetween(
        'astro_central_spindle',
        [0, -(L.rInner - 0.02 * S), 0],
        [0, L.rInner - 0.02 * S, 0],
        0.014 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: ringInnerPivot }
    );

    // Optional 3rd Ring: Tilted Ecliptic Zodiac Band (ringCount >= 3)
    if (ringCount >= 3) {
        const eclipticOffset = makeOffsetGroup(ringInnerPivot, 'ecliptic_tilt_offset', { rot: [0.41, 0, 0.18] });
        const eclipticGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCirclePts(L.rEcliptic, ringSegs, true), 0.056 * S, 0.006 * S,
            { axis: 'y', bevelSegments: 1, holes: [makeCirclePts(L.rEclipticIn, ringSegs, false)] }
        ));
        eclipticOffset.add(markNamedPart(makeMesh('astro_ecliptic_zodiac_band', eclipticGeo, matBrassSpinY)));
        eclipticGeo.dispose();

        const pipGeo = new THREE.OctahedronGeometry(0.018 * S, 0);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const pip = makeMesh(`astro_zodiac_marker_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(a) * (L.rEcliptic + 0.008 * S), 0, Math.sin(a) * (L.rEcliptic + 0.008 * S));
            eclipticOffset.add(pip);
        }
        pipGeo.dispose();

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `astro_ecliptic_bridge_${sz > 0 ? 'f' : 'b'}`,
                [0, 0, sz * (L.rEcliptic - 0.01 * S)],
                [0, 0, sz * (L.rInner - 0.02 * S)],
                0.014 * S, matCopper, { embed: 0.015 * S, radialSeg: 8, parent: eclipticOffset }
            );
        }
    }

    // Optional 4th Ring: Inner Lunar Declination Ring (ringCount >= 4)
    if (ringCount >= 4) {
        const lunarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCirclePts(L.rLunar, lodSeg(28, 16), true), 0.026 * S, 0.005 * S,
            { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rLunarIn, lodSeg(28, 16), false)] }
        ));
        ringInnerPivot.add(markNamedPart(makeMesh('astro_lunar_declination_ring', lunarGeo, matBrassSpinY)));
        lunarGeo.dispose();
    }

    // 4. Sighting Alidade Rotor & Orbiting Orrery Satellites (rotor_pivot, Z-axis spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const alidadeLen = L.rInnerIn - 0.025 * S;
    const alidadePts = [
        [-alidadeLen, 0],
        [-alidadeLen * 0.72, 0.026 * S],
        [0, 0.036 * S],
        [alidadeLen * 0.72, 0.026 * S],
        [alidadeLen, 0],
        [alidadeLen * 0.72, -0.026 * S],
        [0, -0.036 * S],
        [-alidadeLen * 0.72, -0.026 * S]
    ];
    const alidadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(alidadePts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('astro_alidade_pointer', alidadeGeo, matBrassSpinZ)));
    alidadeGeo.dispose();

    if (hasOrrerySatellites) {
        const satConfigs = [
            { name: 'planet_azure', r: 0.21 * S, ang: 0.65, rad: 0.038 * S, mat: matPlanetA, ringed: true },
            { name: 'planet_amber', r: 0.27 * S, ang: 2.75, rad: 0.032 * S, mat: matPlanetB, ringed: false },
            { name: 'moon_pearl', r: 0.17 * S, ang: 4.55, rad: 0.024 * S, mat: matGlow, ringed: false }
        ];
        for (const sc of satConfigs) {
            const px = Math.cos(sc.ang) * sc.r;
            const py = Math.sin(sc.ang) * sc.r;
            makeStrutBetween(`astro_orbit_arm_${sc.name}`, [0, 0, 0], [px, py, 0], 0.009 * S, matCopper, { embed: 0.01 * S, radialSeg: 6, parent: rotorPivot });
            const pGeo = new THREE.SphereGeometry(sc.rad, 12, 10);
            const pMesh = makeMesh(`astro_${sc.name}`, pGeo, sc.mat, sc.mat !== matGlow);
            pMesh.position.set(px, py, 0);
            rotorPivot.add(pMesh);
            pGeo.dispose();

            if (sc.ringed) {
                const satRingGeo = new THREE.TorusGeometry(sc.rad * 1.65, 0.006 * S, 6, 16);
                satRingGeo.rotateX(Math.PI * 0.38);
                const satRing = makeMesh('astro_planet_azure_ring', satRingGeo, matBrassSpinZ);
                satRing.position.set(px, py, 0);
                rotorPivot.add(satRing);
                satRingGeo.dispose();
            }
        }
    }

    // 5. Central Solar Astral Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sunGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('astro_solar_core_crystal', sunGeo, matGlow, false)));
    sunGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(L.rCore + 0.016 * S, 0.008 * S, 6, 18);
    const cageA = makeMesh('astro_core_cage_a', cageGeo, matBrassSpinY);
    const cageB = makeMesh('astro_core_cage_b', cageGeo, matBrassSpinY);
    cageB.rotation.y = Math.PI * 0.5;
    corePivot.add(cageA, cageB);
    cageGeo.dispose();

    const glassDomeGeo = new THREE.SphereGeometry(L.rGlass, 16, 12);
    corePivot.add(makeMesh('astro_core_crystal_lens', glassDomeGeo, matGlass, false));
    glassDomeGeo.dispose();

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.54 * S, L.drumMidY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.54 * S, L.drumMidY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthWood, drumHousing], { name: 'col_astrolabe_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_astrolabe_armillary', type: 'sphere', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}