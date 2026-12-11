// Asset: orrery_planetary_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Heliocentric brass clockwork orrery with concentric planetary gear arms, star-chart dial & optional armillary cage.

export const meta = {
    id: 'orrery_planetary_model',
    name: 'Orrery Planetary Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_orrery', 'interactive_astronomy'],
    sceneTags: ['orrery', 'planetary', 'solar_system', 'astronomy', 'science', 'brass', 'clockwork', 'education'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'observatory_cobalt', 'celestial_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbitSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        planetCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasArmillaryCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Orrery', values: { colorway: 'royal_brass', accentColor: '', orbitSpan: 0.56, planetCount: 4, hasArmillaryCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Orrery', values: { colorway: 'celestial_ivory', accentColor: '', orbitSpan: 0.46, planetCount: 3, hasArmillaryCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 5-Planet Armillary', values: { colorway: 'royal_brass', accentColor: '', orbitSpan: 0.68, planetCount: 5, hasArmillaryCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Observatory Glow', values: { colorway: 'observatory_cobalt', accentColor: '#00E5FF', orbitSpan: 0.60, planetCount: 5, hasArmillaryCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Horizon Mechanism', values: { colorway: 'observatory_cobalt', accentColor: '#FF9E2C', orbitSpan: 0.60, planetCount: 4, hasArmillaryCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['celestial_armillary_sphere', 'brass_refractor_telescope', 'geological_globe_stand', 'antique_sextant_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'observatory_cobalt', 'celestial_ivory'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbitSpan = clamp(options.orbitSpan, 0.46, 0.68, 0.56);
    const planetCount = clampInt(options.planetCount, 3, 5, 4);
    const hasArmillaryCage = options.hasArmillaryCage !== undefined ? Boolean(options.hasArmillaryCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, orbitSpan, planetCount, hasArmillaryCage, nightMode, scale: S });

    const PALETTES = {
        royal_brass: {
            wood: '#5E3B22', brass: '#D4A24C', iron: '#383E48', velvet: '#1F2A44',
            sun: '#FF9E2C', dialBg: '#161E30', ringTint: '#E5C687'
        },
        observatory_cobalt: {
            wood: '#2A3342', brass: '#C4CFD9', iron: '#242B35', velvet: '#16243D',
            sun: '#00E5FF', dialBg: '#0E1726', ringTint: '#8FD3F4'
        },
        celestial_ivory: {
            wood: '#8C6239', brass: '#D9B166', iron: '#4A433D', velvet: '#2E3B33',
            sun: '#FFB347', dialBg: '#1D2722', ringTint: '#F2DFB6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const sunHex = resolveHex(accentColor, pal.sun);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.055 * S,
        drumH: 0.21 * S,
        rDrumBase: 0.34 * S,
        rDrumTop: 0.30 * S,
        deckY: 0.265 * S,
        columnH: 0.44 * S,
        sunY: 0.72 * S,
        rSun: 0.095 * S,
        orbitSpanM: orbitSpan * S,
        rCage: (orbitSpan + 0.115) * S,
        topAnchorY: (hasArmillaryCage ? 0.72 + (orbitSpan + 0.115) + 0.16 : 0.72 + 0.28) * S
    });

    const matWood = makeMat('mat_orrery_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_orrery_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_orrery_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGearBrass = makeMat('mat_orrery_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_orrery_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
    });
    const matSun = makeMat('mat_orrery_sun', 'emissive_core', {
        color: sunHex, roughness: 0.14, metalness: 0.08,
        emissive: sunHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: sunHex, dayEmissiveIntensity: 0.45,
        nightEmissive: sunHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matPlanetRocky = makeMat('mat_orrery_planet_rocky', 'stone_mineral', {
        color: '#B87856', roughness: 0.78, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matPlanetOcean = makeMat('mat_orrery_planet_ocean', 'primary_surface', {
        color: '#2F6FD6', roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.45, aoAxis: 'radial_y'
    });
    const matPlanetRust = makeMat('mat_orrery_planet_rust', 'primary_surface', {
        color: '#C9563B', roughness: 0.66, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matPlanetGas = makeMat('mat_orrery_planet_gas', 'primary_surface', {
        color: '#D8A86C', roughness: 0.46, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matPlanetRing = makeMat('mat_orrery_planet_ring', 'glass_clear', {
        color: pal.ringTint, roughness: 0.16, metalness: 0.18,
        transparent: true, opacity: 0.76, depthWrite: false, aoAxis: 'radial_y'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.sun);
        if (matByName.mat_orrery_wood) matByName.mat_orrery_wood.color.set(p.wood);
        if (matByName.mat_orrery_velvet) matByName.mat_orrery_velvet.color.set(p.velvet);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.brass);
        if (matByName.mat_orrery_gear) matByName.mat_orrery_gear.color.set(p.brass);
        if (matByName.mat_orrery_iron) matByName.mat_orrery_iron.color.set(p.iron);
        if (matByName.mat_orrery_planet_ring) matByName.mat_orrery_planet_ring.color.set(p.ringTint);
        if (matByName.mat_orrery_sun) {
            matByName.mat_orrery_sun.color.set(g);
            setDayEmissive(matByName.mat_orrery_sun, g, 0.45);
            setNightEmissive(matByName.mat_orrery_sun, g, 1.55);
        }
        if (matByName.mat_orrery_dial_decal) {
            setDayEmissive(matByName.mat_orrery_dial_decal, g, 0.18);
            setNightEmissive(matByName.mat_orrery_dial_decal, g, 0.95);
        }
        if (matByName.mat_orrery_plaque_decal) {
            setDayEmissive(matByName.mat_orrery_plaque_decal, g, 0.20);
            setNightEmissive(matByName.mat_orrery_plaque_decal, g, 1.10);
        }
    });

    // 1. Stepped Turned Wooden Drum Pedestal + 4 Bun Feet
    const drumGeo = makeLatheProfile([
        [0, L.footH - 0.012 * S],
        [L.rDrumBase * 0.96, L.footH - 0.012 * S],
        [L.rDrumBase, L.footH + 0.015 * S],
        [L.rDrumBase, L.footH + 0.048 * S],
        [L.rDrumTop + 0.018 * S, L.footH + 0.068 * S],
        [L.rDrumTop + 0.012 * S, L.deckY - 0.032 * S],
        [L.rDrumTop + 0.022 * S, L.deckY - 0.018 * S],
        [L.rDrumTop, L.deckY],
        [0, L.deckY]
    ], 28);
    const plinthDrum = markNamedPart(makeMesh('orrery_plinth_drum', drumGeo, matWood));
    animGroup.add(plinthDrum);
    drumGeo.dispose();

    const lowerTrimGeo = makeLatheProfile([
        [L.rDrumBase - 0.008 * S, L.footH + 0.012 * S],
        [L.rDrumBase + 0.012 * S, L.footH + 0.018 * S],
        [L.rDrumBase + 0.012 * S, L.footH + 0.044 * S],
        [L.rDrumBase - 0.008 * S, L.footH + 0.050 * S],
        [L.rDrumBase - 0.008 * S, L.footH + 0.012 * S]
    ], 28);
    animGroup.add(makeMesh('orrery_base_brass_collar', lowerTrimGeo, matBrass));
    lowerTrimGeo.dispose();

    const deckRimGeo = makeLatheProfile([
        [L.rDrumTop - 0.026 * S, L.deckY - 0.006 * S],
        [L.rDrumTop + 0.020 * S, L.deckY - 0.006 * S],
        [L.rDrumTop + 0.020 * S, L.deckY + 0.016 * S],
        [L.rDrumTop - 0.018 * S, L.deckY + 0.016 * S],
        [L.rDrumTop - 0.026 * S, L.deckY - 0.006 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('orrery_zodiac_bezel', deckRimGeo, matBrass)));
    deckRimGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.038 * S, 0],
        [0.052 * S, 0.018 * S],
        [0.046 * S, 0.042 * S],
        [0.034 * S, L.footH + 0.012 * S],
        [0, L.footH + 0.012 * S]
    ], 14);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const foot = makeMesh(`orrery_bun_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(Math.cos(ang) * (L.rDrumBase * 0.78), 0, Math.sin(ang) * (L.rDrumBase * 0.78));
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Top-Down 512px Star-Chart & Zodiac Dial Decal
    const matDial = makeCanvasDecal('mat_orrery_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2); ctx2d.stroke();

        for (let t = 0; t < 36; t++) {
            const a = (t / 36) * Math.PI * 2;
            const major = t % 3 === 0;
            const r0 = w * (major ? 0.37 : 0.42);
            const r1 = w * 0.46;
            ctx2d.lineWidth = major ? 4 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }

        ctx2d.strokeStyle = sunHex;
        ctx2d.lineWidth = 2;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx2d.stroke();
        }

        const numerals = ['XII', 'III', 'VI', 'IX'];
        ctx2d.fillStyle = '#F5E7C8';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        numerals.forEach((lbl, idx) => {
            const a = -Math.PI * 0.5 + idx * Math.PI * 0.5;
            ctx2d.fillText(lbl, cx + Math.cos(a) * w * 0.305, cy + Math.sin(a) * w * 0.305, 56);
        });
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: sunHex, dayEmissiveIntensity: 0.18,
        nightEmissive: sunHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const dialDiam = (L.rDrumTop - 0.032 * S) * 1.88;
    mountSurfaceDecal('orrery_star_chart_dial', plinthDrum, matDial, [dialDiam, dialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Front Nameplate Plaque (+Z), Rear Inspection Plate (-Z) & Side Hand-Crank (+X)
    const plaqueHousing = markNamedPart(makeMesh(
        'orrery_plaque_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness)),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinthDrum, '+z', 0.014 * S, [0, 0.012 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_orrery_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7EAD2';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOLAR ORRERY', w * 0.5, h * 0.40, w - 56);
        ctx2d.fillStyle = sunHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('HELIOCENTRIC CLOCKWORK', w * 0.5, h * 0.74, w - 56);
    }, {
        width: 512, height: 160,
        dayEmissive: sunHex, dayEmissiveIntensity: 0.20,
        nightEmissive: sunHex, nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    mountSurfaceDecal('orrery_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = markNamedPart(makeMesh(
        'orrery_rear_access_plate',
        makeRecessedPanel(0.18 * S, 0.092 * S, 0.030 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matIron
    ));
    rearPlate.position.set(0, L.footH + 0.125 * S, -(L.rDrumTop + 0.016 * S));
    animGroup.add(rearPlate);

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`orrery_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * 0.072 * S, L.footH + 0.125 * S + sy * 0.030 * S, -(L.rDrumTop + 0.031 * S));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const crankBossGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.025 * S], [0.020 * S, 0.035 * S], [0.020 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const crankBoss = makeMesh('orrery_crank_boss', crankBossGeo, matBrass);
    crankBoss.rotation.z = -Math.PI * 0.5;
    crankBoss.position.set(L.rDrumTop + 0.002 * S, L.footH + 0.125 * S, 0);
    animGroup.add(crankBoss);
    crankBossGeo.dispose();

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.rDrumTop + 0.072 * S, L.footH + 0.125 * S, 0], {
        role: 'hand_crank', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crankArm = makeMesh('orrery_crank_arm', makeRoundedBox(0.016 * S, 0.11 * S, 0.022 * S, 0.005 * S, 2, 2.4), matBrass);
    crankArm.position.set(0, 0.045 * S, 0);
    const crankHandleGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.018 * S, 0.028 * S], [0.015 * S, 0.068 * S], [0, 0.074 * S]
    ], 10);
    const crankHandle = makeMesh('orrery_crank_handle', crankHandleGeo, matWood);
    crankHandle.rotation.z = -Math.PI * 0.5;
    crankHandle.position.set(0.004 * S, 0.088 * S, 0);
    crankPivot.add(crankArm, crankHandle);
    crankHandleGeo.dispose();

    // 4. Central Brass Column, Exposed Idler Pinion & Glowing Sun Core
    const colGeo = makeLatheProfile([
        [0, L.deckY - 0.015 * S],
        [0.078 * S, L.deckY - 0.015 * S],
        [0.072 * S, L.deckY + 0.026 * S],
        [0.048 * S, L.deckY + 0.055 * S],
        [0.042 * S, L.deckY + 0.25 * S],
        [0.026 * S, L.deckY + 0.30 * S],
        [0.024 * S, L.sunY - L.rSun + 0.018 * S],
        [0.044 * S, L.sunY - L.rSun + 0.025 * S],
        [0, L.sunY - L.rSun + 0.025 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('orrery_central_column', colGeo, matBrass)));
    colGeo.dispose();

    const idlerPillarGeo = makeLatheProfile([
        [0, L.deckY - 0.010 * S], [0.026 * S, L.deckY - 0.010 * S],
        [0.016 * S, L.deckY + 0.02 * S], [0.016 * S, L.deckY + 0.145 * S], [0, L.deckY + 0.155 * S]
    ], 12);
    const idlerPillar = makeMesh('orrery_idler_pillar', idlerPillarGeo, matIron);
    idlerPillar.position.set(-0.148 * S, 0, -0.095 * S);
    animGroup.add(idlerPillar);
    idlerPillarGeo.dispose();

    const idlerPivot = markNamedPart(mountPivotAtLocal('gear_idler_pivot', animGroup, [-0.148 * S, L.deckY + 0.095 * S, -0.095 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const idlerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.068 * S, 0.052 * S, 0.46), 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const idlerCog = makeMesh('orrery_idler_cog', idlerCogGeo, matGearBrass);
    idlerCog.rotation.x = Math.PI * 0.5;
    idlerPivot.add(idlerCog);
    idlerCogGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sunY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sunOrb = markNamedPart(makeMesh('orrery_sun_core', new THREE.SphereGeometry(L.rSun, 20, 14), matSun, false));
    const sunEquatorGeo = new THREE.TorusGeometry(L.rSun * 1.14, 0.008 * S, 8, 24);
    sunEquatorGeo.rotateX(Math.PI * 0.5);
    const sunEquator = makeMesh('orrery_sun_collar', sunEquatorGeo, matGearBrass);
    const sunSpireGeo = makeLatheProfile([
        [0, L.rSun * 0.88], [0.020 * S, L.rSun * 0.96], [0.006 * S, L.rSun * 1.42], [0, L.rSun * 1.56]
    ], 10);
    const sunSpire = makeMesh('orrery_sun_finial', sunSpireGeo, matBrass);
    corePivot.add(sunOrb, sunEquator, sunSpire);
    sunEquatorGeo.dispose();
    sunSpireGeo.dispose();

    // 5. Concentric Planetary Orbit Arms & Clockwork Gears (3 to 5 Planets)
    const PLANET_SPECS = [
        { name: 'mercury', rFrac: 0.34, rPlanet: 0.024, phaseDeg: 38, rpm: 24, teeth: 10, cogR: 0.072, mat: matPlanetRocky, hasMoon: false, hasRing: false },
        { name: 'venus', rFrac: 0.50, rPlanet: 0.032, phaseDeg: 142, rpm: 16, teeth: 12, cogR: 0.086, mat: matPlanetGas, hasMoon: false, hasRing: false },
        { name: 'earth', rFrac: 0.67, rPlanet: 0.038, phaseDeg: 245, rpm: 11, teeth: 14, cogR: 0.100, mat: matPlanetOcean, hasMoon: true, hasRing: false },
        { name: 'mars', rFrac: 0.84, rPlanet: 0.030, phaseDeg: 325, rpm: 7.5, teeth: 16, cogR: 0.114, mat: matPlanetRust, hasMoon: false, hasRing: false },
        { name: 'saturn', rFrac: 1.00, rPlanet: 0.044, phaseDeg: 88, rpm: 4.8, teeth: 18, cogR: 0.128, mat: matPlanetGas, hasMoon: false, hasRing: true }
    ];

    for (let i = 0; i < planetCount; i++) {
        const spec = PLANET_SPECS[i];
        const sleeveY = L.deckY + (0.245 - i * 0.040) * S;
        const orbitR = Math.max(0.17 * S, L.orbitSpanM * spec.rFrac);
        const rPlanet = spec.rPlanet * S;
        const riseY = L.sunY - sleeveY;

        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, sleeveY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: spec.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(spec.teeth, spec.cogR * S, spec.cogR * 0.80 * S, 0.45),
            0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
        ));
        const cogMesh = makeMesh(`orrery_gear_${spec.name}`, cogGeo, matGearBrass);
        cogMesh.rotation.x = Math.PI * 0.5;
        ringPivot.add(cogMesh);
        cogGeo.dispose();

        const armOffset = makeOffsetGroup(ringPivot, `ring_${i + 1}_offset`, {
            rot: [0, (spec.phaseDeg * Math.PI) / 180, 0]
        });

        const armPts = [
            [0.030 * S, 0, 0],
            [orbitR * 0.42, 0, 0],
            [orbitR * 0.78, riseY * 0.18, 0],
            [orbitR * 0.96, riseY * 0.62, 0],
            [orbitR, riseY - rPlanet * 0.85, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 16, 8, {
            profile: 'round', capEnds: true
        });
        armOffset.add(makeMesh(`orrery_arm_${spec.name}`, armGeo, matGearBrass));
        armGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, riseY - rPlanet * 1.18],
            [0.014 * S, riseY - rPlanet * 1.12],
            [0.018 * S, riseY - rPlanet * 0.82],
            [0, riseY - rPlanet * 0.75]
        ], 10);
        const cupMesh = makeMesh(`orrery_cup_${spec.name}`, cupGeo, matBrass);
        cupMesh.position.set(orbitR, 0, 0);
        armOffset.add(cupMesh);
        cupGeo.dispose();

        const planetGeo = makeSmoothBlob(rPlanet, { wSeg: 16, hSeg: 12, amp: 0.025, freq: 3.0, seed: 101 + i * 17 });
        const planetMesh = markNamedPart(makeMesh(`orrery_planet_${spec.name}`, planetGeo, spec.mat));
        planetMesh.position.set(orbitR, riseY, 0);
        armOffset.add(planetMesh);
        planetGeo.dispose();

        if (spec.hasMoon) {
            const moonStemPts = [
                [orbitR, riseY - rPlanet * 1.05, 0],
                [orbitR + 0.042 * S, riseY - rPlanet * 1.05, 0.032 * S],
                [orbitR + 0.046 * S, riseY + 0.012 * S, 0.036 * S]
            ];
            const moonStemGeo = makeTaperedTube(moonStemPts, 0.004 * S, 8, 6, { capEnds: true });
            armOffset.add(makeMesh('orrery_earth_moon_arm', moonStemGeo, matGearBrass));
            moonStemGeo.dispose();
            const moonMesh = makeMesh('orrery_earth_moon', new THREE.SphereGeometry(0.013 * S, 10, 8), matPlanetRocky);
            moonMesh.position.set(orbitR + 0.046 * S, riseY + 0.020 * S, 0.036 * S);
            armOffset.add(moonMesh);
        }

        if (spec.hasRing) {
            const saturnRingGeo = makeLatheProfile([
                [rPlanet * 1.32, -0.003 * S],
                [rPlanet * 2.05, -0.002 * S],
                [rPlanet * 2.05, 0.002 * S],
                [rPlanet * 1.32, 0.003 * S],
                [rPlanet * 1.32, -0.003 * S]
            ], 24);
            const saturnRing = makeMesh('orrery_saturn_ring', saturnRingGeo, matPlanetRing);
            saturnRing.position.set(orbitR, riseY, 0);
            saturnRing.rotation.set(0.38, 0, -0.22);
            armOffset.add(saturnRing);
            saturnRingGeo.dispose();
        }
    }

    // 6. Optional Grand Armillary Horizon Ring & Meridian Cage
    if (hasArmillaryCage) {
        const horizonY = L.sunY - 0.055 * S;
        const horizonGeo = makeLatheProfile([
            [L.rCage - 0.032 * S, horizonY - 0.014 * S],
            [L.rCage + 0.012 * S, horizonY - 0.014 * S],
            [L.rCage + 0.018 * S, horizonY],
            [L.rCage + 0.012 * S, horizonY + 0.014 * S],
            [L.rCage - 0.032 * S, horizonY + 0.014 * S],
            [L.rCage - 0.032 * S, horizonY - 0.014 * S]
        ], 40);
        animGroup.add(markNamedPart(makeMesh('orrery_ecliptic_ring', horizonGeo, matBrass)));
        horizonGeo.dispose();

        const meridianGeo = new THREE.TorusGeometry(L.rCage - 0.008 * S, 0.014 * S, 10, 44, Math.PI);
        const meridianArch = markNamedPart(makeMesh('orrery_meridian_arch', meridianGeo, matBrass));
        meridianArch.position.set(0, horizonY, 0);
        animGroup.add(meridianArch);
        meridianGeo.dispose();

        const crossArchGeo = new THREE.TorusGeometry(L.rCage - 0.022 * S, 0.010 * S, 8, 40, Math.PI);
        const crossArch = makeMesh('orrery_colure_arch', crossArchGeo, matIron);
        crossArch.position.set(0, horizonY, 0);
        crossArch.rotation.y = Math.PI * 0.5;
        animGroup.add(crossArch);
        crossArchGeo.dispose();

        const crownFinialGeo = makeLatheProfile([
            [0, -0.018 * S], [0.026 * S, -0.012 * S], [0.020 * S, 0.016 * S],
            [0.030 * S, 0.038 * S], [0.012 * S, 0.072 * S], [0, 0.115 * S]
        ], 12);
        const crownFinial = markNamedPart(makeMesh('orrery_celestial_finial', crownFinialGeo, matBrass));
        crownFinial.position.set(0, horizonY + (L.rCage - 0.008 * S), 0);
        animGroup.add(crownFinial);
        crownFinialGeo.dispose();

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const cA = Math.cos(ang);
            const sA = Math.sin(ang);
            const rStart = L.rDrumTop * 0.90;
            const rMid = (rStart + L.rCage) * 0.56;
            const strutPts = [
                [cA * rStart, L.deckY - 0.010 * S, sA * rStart],
                [cA * (rStart + 0.08 * S), L.deckY + (horizonY - L.deckY) * 0.26, sA * (rStart + 0.08 * S)],
                [cA * rMid, L.deckY + (horizonY - L.deckY) * 0.68, sA * rMid],
                [cA * (L.rCage - 0.010 * S), horizonY + 0.004 * S, sA * (L.rCage - 0.010 * S)]
            ];
            const strutGeo = makeTaperedTube(strutPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.014 * S], 14, 8, {
                profile: 'round', capEnds: true
            });
            animGroup.add(makeMesh(`orrery_cage_strut_${b + 1}`, strutGeo, matIron));
            strutGeo.dispose();
        }
    }

    // 7. Recessed Felt Bottom Pad (Clean Underside)
    const feltGeo = makeLatheProfile([[0, L.footH - 0.016 * S], [L.rDrumBase * 0.72, L.footH - 0.016 * S], [L.rDrumBase * 0.72, L.footH - 0.006 * S], [0, L.footH - 0.006 * S]], 20);
    animGroup.add(makeMesh('orrery_felt_pad', feltGeo, matVelvet));
    feltGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_orrery_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}