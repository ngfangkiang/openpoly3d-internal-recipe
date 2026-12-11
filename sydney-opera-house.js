// Asset: sydney_opera_house | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental Sydney Opera House waterfront landmark with interlocking ceramic sail clusters, pink-granite Bennelong podium, bronze glass curtain walls, and Vivid night illumination.
export const meta = {
    id: 'sydney_opera_house',
    name: 'Sydney Opera House Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 18.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'waterfront_monument'],
    sceneTags: ['landmark', 'monument', 'opera_house', 'sydney', 'architecture', 'harbour', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbour_cream', options: ['harbour_cream', 'vivid_sunset', 'midnight_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasBennelongPavilion: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Harbour Cream', values: { colorway: 'harbour_cream', accentColor: '', spireRatio: 1.0, hasBennelongPavilion: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Twin-Hall Civic Model', values: { colorway: 'harbour_cream', accentColor: '', spireRatio: 0.9, hasBennelongPavilion: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Soaring Sails', values: { colorway: 'vivid_sunset', accentColor: '', spireRatio: 1.15, hasBennelongPavilion: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Vivid Harbour Night', values: { colorway: 'midnight_ceramic', accentColor: '#00E5FF', spireRatio: 1.05, hasBennelongPavilion: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Dual-Cluster', values: { colorway: 'vivid_sunset', accentColor: '#FF9E2C', spireRatio: 1.0, hasBennelongPavilion: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbour_suspension_bridge', 'circular_quay_ferry', 'waterfront_promenade_lamp', 'city_asphalt_boulevard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLoftSurface, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbour_cream', 'vivid_sunset', 'midnight_ceramic'], 'harbour_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasBennelongPavilion = options.hasBennelongPavilion !== undefined ? Boolean(options.hasBennelongPavilion) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasBennelongPavilion, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbour_cream: {
            shell: '#F5EFE2',
            rib: '#DDD3C2',
            granite: '#B89B8C',
            seawall: '#4B525C',
            bronze: '#8C6A43',
            glass: '#6C5642',
            glow: '#FFB14A'
        },
        vivid_sunset: {
            shell: '#FAF3E6',
            rib: '#E2CEB5',
            granite: '#C69780',
            seawall: '#434A54',
            bronze: '#B88446',
            glass: '#7D5B3E',
            glow: '#FF6B4A'
        },
        midnight_ceramic: {
            shell: '#E8EDF5',
            rib: '#C2CCD8',
            granite: '#6D6872',
            seawall: '#2B313B',
            bronze: '#9A8460',
            glass: '#3F546A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbour_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        hasBennelongPavilion,
        hasFloodlights,
        seawallW: 31.2 * S,
        seawallH: 1.5 * S,
        seawallD: 37.6 * S,
        apronW: 29.6 * S,
        apronH: 0.55 * S,
        apronD: 35.8 * S,
        podiumW: 25.4 * S,
        podiumH: 4.1 * S,
        podiumD: 29.8 * S,
        podiumZ: -1.6 * S,
        podiumTopY: 6.10 * S,
        stairW: 11.4 * S,
        stairSteps: 7,
        concertX: -5.4 * S,
        theatreX: 5.8 * S,
        bennelongX: 8.6 * S,
        bennelongZ: 9.8 * S,
        rBeacon: 0.34 * S,
        rFlagPole: 0.14 * S
    });

    const matShell = makeMat('mat_opera_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.36,
        metalness: 0.05,
        clearcoat: 0.24,
        clearcoatRoughness: 0.24,
        microTexture: true,
        microKind: 'roof_tiles',
        weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_opera_rib', 'secondary_trim', {
        color: pal.rib,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matGranite = makeMat('mat_opera_granite', 'stone_mineral', {
        color: pal.granite,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matSeawall = makeMat('mat_opera_seawall', 'stone_mineral', {
        color: pal.seawall,
        roughness: 0.90,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matBronze = makeMat('mat_opera_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_opera_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_opera_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbour_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_opera_shell) matByName.mat_opera_shell.color.set(p.shell);
        if (matByName.mat_opera_rib) matByName.mat_opera_rib.color.set(p.rib);
        if (matByName.mat_opera_granite) matByName.mat_opera_granite.color.set(p.granite);
        if (matByName.mat_opera_seawall) matByName.mat_opera_seawall.color.set(p.seawall);
        if (matByName.mat_opera_bronze) matByName.mat_opera_bronze.color.set(p.bronze);
        if (matByName.mat_opera_glass) matByName.mat_opera_glass.color.set(p.glass);
        if (matByName.mat_opera_glow) {
            matByName.mat_opera_glow.color.set(g);
            setDayEmissive(matByName.mat_opera_glow, g, 0.28);
            setNightEmissive(matByName.mat_opera_glow, g, 1.55);
        }
    });

    const podiumGroup = makeGroup('opera_podium_group');
    const concertGroup = makeGroup('opera_concert_hall_group');
    const theatreGroup = makeGroup('opera_theatre_group');
    animGroup.add(podiumGroup, concertGroup, theatreGroup);

    const seawall = markNamedPart(makeMesh(
        'opera_seawall_plinth',
        makeRoundedBox(L.seawallW, L.seawallH, L.seawallD, 0.16 * S, 2, 2.4),
        matSeawall
    ));
    seawall.position.set(0, L.seawallH * 0.5, 0);
    podiumGroup.add(seawall);

    const apron = markNamedPart(makeMesh(
        'opera_harbour_promenade',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.10 * S, 2, 2.5),
        matGranite
    ));
    apron.position.set(0, L.seawallH + L.apronH * 0.5 - 0.02 * S, 0);
    podiumGroup.add(apron);

    const podiumBaseY = L.seawallH + L.apronH - 0.04 * S;
    const podiumMain = markNamedPart(makeMesh(
        'opera_podium_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, 2.5, 0.96)),
        matGranite
    ));
    podiumMain.position.set(0, podiumBaseY + L.podiumH * 0.5, L.podiumZ);
    podiumGroup.add(podiumMain);

    const concourseCap = markNamedPart(makeMesh(
        'opera_podium_cornice',
        makeRoundedBox(L.podiumW - 0.42 * S, 0.34 * S, L.podiumD - 0.42 * S, 0.08 * S, 1, 2.5),
        matRib
    ));
    concourseCap.position.set(0, L.podiumTopY - 0.12 * S, L.podiumZ);
    podiumGroup.add(concourseCap);

    const pierGeo = makeRoundedBox(0.68 * S, L.podiumH - 0.24 * S, 0.84 * S, 0.06 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const pz = L.podiumZ - L.podiumD * 0.38 + i * (L.podiumD * 0.19);
        for (const sx of [-1, 1]) {
            const pier = makeMesh(`opera_podium_pier_${sx > 0 ? 'l' : 'r'}_${i + 1}`, pierGeo, matSeawall);
            pier.position.set(sx * (L.podiumW * 0.5 + 0.06 * S), podiumBaseY + L.podiumH * 0.48, pz);
            podiumGroup.add(pier);
        }
    }
    for (let i = 0; i < 4; i++) {
        const px = -L.podiumW * 0.36 + i * (L.podiumW * 0.24);
        const rearPier = makeMesh(`opera_harbour_buttress_${i + 1}`, pierGeo, matSeawall);
        rearPier.position.set(px, podiumBaseY + L.podiumH * 0.48, L.podiumZ - L.podiumD * 0.5 - 0.06 * S);
        podiumGroup.add(rearPier);
    }
    pierGeo.dispose();

    const rearColonnadeGeo = makeRecessedPanel(16.8 * S, 2.4 * S, 0.72 * S, 0.32 * S, 0.46 * S, 0.05 * S, { face: '-z' });
    const rearColonnade = markNamedPart(makeMesh('opera_harbour_colonnade', rearColonnadeGeo, matSeawall));
    rearColonnade.position.set(0, podiumBaseY + 1.55 * S, L.podiumZ - L.podiumD * 0.5 - 0.08 * S);
    podiumGroup.add(rearColonnade);
    rearColonnadeGeo.dispose();

    const rearGlassGeo = makeRoundedBox(15.6 * S, 1.7 * S, 0.12 * S, 0.02 * S, 1, 2.2);
    const rearGlass = makeMesh('opera_harbour_foyer_glass', rearGlassGeo, matGlass, false);
    rearGlass.position.set(0, podiumBaseY + 1.55 * S, L.podiumZ - L.podiumD * 0.5 - 0.14 * S);
    const rearGlow = makeMesh('opera_harbour_foyer_glow', makeRoundedBox(15.2 * S, 1.5 * S, 0.08 * S, 0.02 * S, 1, 2.0), matGlow, false);
    rearGlow.position.set(0, podiumBaseY + 1.55 * S, L.podiumZ - L.podiumD * 0.5 - 0.04 * S);
    podiumGroup.add(rearGlass, rearGlow);
    rearGlassGeo.dispose();

    const stairStartZ = L.podiumZ + L.podiumD * 0.5;
    const stairRun = 4.4 * S;
    const stepH = L.podiumH / L.stairSteps;
    const stepD = stairRun / L.stairSteps;
    for (let si = 0; si < L.stairSteps; si++) {
        const t = si / L.stairSteps;
        const curH = stepH * (L.stairSteps - si);
        const curW = L.stairW + si * 0.22 * S;
        const sMesh = makeMesh(
            `opera_grand_step_${si + 1}`,
            makeRoundedBox(curW, curH, stepD - 0.03 * S, 0.04 * S, 1, 2.4),
            si % 2 === 0 ? matGranite : matRib
        );
        sMesh.position.set(-1.4 * S, podiumBaseY + curH * 0.5 - 0.02 * S, stairStartZ + (si + 0.5) * stepD);
        podiumGroup.add(sMesh);
    }

    for (const sx of [-1, 1]) {
        const cheekX = -1.4 * S + sx * (L.stairW * 0.5 + 0.65 * S);
        const cheek = makeMesh(
            `opera_stair_cheek_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.56 * S, L.podiumH * 0.62, stairRun + 0.35 * S, 0.06 * S, 1, 2.4),
            matGranite
        );
        cheek.position.set(cheekX, podiumBaseY + L.podiumH * 0.31, stairStartZ + stairRun * 0.5);
        podiumGroup.add(cheek);

        const rail = makeStrutBetween(
            `opera_stair_rail_${sx > 0 ? 'l' : 'r'}`,
            [cheekX, L.podiumTopY + 0.55 * S, stairStartZ - 0.1 * S],
            [cheekX, podiumBaseY + 0.95 * S, stairStartZ + stairRun + 0.05 * S],
            0.09 * S,
            matBronze,
            { embed: 0.04 * S, radialSeg: 8 }
        );
        podiumGroup.add(rail);
    }

    const entryVestibule = markNamedPart(makeMesh(
        'opera_entry_vestibule',
        makeRecessedPanel(4.6 * S, 2.4 * S, 0.72 * S, 0.30 * S, 0.48 * S, 0.05 * S),
        matSeawall
    ));
    entryVestibule.position.set(7.6 * S, podiumBaseY + 1.45 * S, stairStartZ + 0.08 * S);
    podiumGroup.add(entryVestibule);

    const matPlaque = makeCanvasDecal('mat_opera_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SYDNEY OPERA HOUSE', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(96, h * 0.68, w - 192, 14);
    }, {
        width: 512,
        height: 192,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('opera_plaque_sign', podiumMain, matPlaque, [3.8 * S, 1.15 * S], {
        face: '+z',
        offsetUV: [7.6 * S, 1.35 * S],
        surfaceOffset: 0.020 * S,
        parent: podiumGroup
    });

    const sailProfileOuter = [
        [-0.50, -0.34],
        [-0.38, -0.34],
        [-0.27, 0.06],
        [0.00, 0.28],
        [0.27, 0.06],
        [0.38, -0.34],
        [0.50, -0.34],
        [0.42, 0.10],
        [0.24, 0.40],
        [0.00, 0.56],
        [-0.24, 0.40],
        [-0.42, 0.10]
    ];

    const buildOperaSailShell = (name, parent, spec) => {
        const {
            x, z, baseY, w, h, d, dirZ = 1,
            leanZ = 0.46, hasGlass = true, mullionCount = 3
        } = spec;
        const sailGroup = makeGroup(`${name}_grp`);
        sailGroup.position.set(x, baseY, z);
        if (dirZ < 0) sailGroup.rotation.y = Math.PI;
        parent.add(sailGroup);

        const pathPts = [
            [0, -0.22 * S, -d * 0.42],
            [0, h * 0.28, -d * 0.24],
            [0, h * 0.62, d * 0.04],
            [0, h * 0.88, d * (leanZ * 0.68)],
            [0, h, d * leanZ]
        ];
        const stations = [
            { t: 0.00, profile: sailProfileOuter, scaleX: w * 0.68, scaleY: d * 0.34 },
            { t: 0.28, profile: sailProfileOuter, scaleX: w * 1.00, scaleY: d * 0.46 },
            { t: 0.62, profile: sailProfileOuter, scaleX: w * 0.82, scaleY: d * 0.38 },
            { t: 0.88, profile: sailProfileOuter, scaleX: w * 0.38, scaleY: d * 0.20 },
            { t: 1.00, profile: sailProfileOuter, scaleX: w * 0.07, scaleY: d * 0.07 }
        ];
        const shellGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
            tubularSeg: 14,
            radialSeg: 12,
            closed: false,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        }));
        const shellMesh = markNamedPart(makeMesh(`${name}_shell`, shellGeo, matShell));
        sailGroup.add(shellMesh);
        shellGeo.dispose();

        const ridgePts = [
            [0, 0.05 * S, -d * 0.44],
            [0, h * 0.32, -d * 0.26],
            [0, h * 0.66, d * 0.02],
            [0, h * 0.99, d * (leanZ - 0.02)]
        ];
        const ridgeStations = [
            { t: 0.0, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.34 * S },
            { t: 0.5, profile: 'rect', scaleX: 0.28 * S, scaleY: 0.42 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.10 * S, scaleY: 0.14 * S }
        ];
        const ridgeGeo = makeLoftSurface(ridgePts, ridgeStations, {
            tubularSeg: 8,
            radialSeg: 4,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: false
        });
        const ridgeMesh = makeMesh(`${name}_spine`, ridgeGeo, matRib);
        sailGroup.add(ridgeMesh);
        ridgeGeo.dispose();

        if (hasGlass) {
            const gW = w * 0.40;
            const gH = h * 0.58;
            const glassPts = [
                [-gW, 0],
                [gW, 0],
                [gW * 0.68, gH * 0.56],
                [0, gH],
                [-gW * 0.68, gH * 0.56]
            ];
            const glassGeo = makeBeveledExtrude(glassPts, 0.14 * S, 0.02 * S, { axis: 'z', bevelSegments: 1 });
            const glassMesh = makeMesh(`${name}_glass`, glassGeo, matGlass, false);
            glassMesh.position.set(0, -0.06 * S, d * 0.14);
            glassMesh.rotation.x = -0.22;
            sailGroup.add(glassMesh);
            glassGeo.dispose();

            const glowBacking = makeMesh(
                `${name}_foyer_glow`,
                makeRoundedBox(gW * 1.35, gH * 0.52, 0.16 * S, 0.03 * S, 1, 2.0),
                matGlow,
                false
            );
            glowBacking.position.set(0, gH * 0.28, d * 0.02);
            sailGroup.add(glowBacking);

            for (let mi = 0; mi < mullionCount; mi++) {
                const frac = mullionCount === 1 ? 0 : (mi / (mullionCount - 1) - 0.5) * 1.42;
                const mx = frac * gW;
                const mh = gH * (1 - Math.abs(frac) * 0.62);
                const mul = makeStrutBetween(
                    `${name}_mullion_${mi + 1}`,
                    [mx, -0.05 * S, d * 0.20],
                    [mx * 0.65, mh, d * 0.20 + mh * 0.22],
                    0.075 * S,
                    matBronze,
                    { embed: 0.04 * S, radialSeg: 6 }
                );
                sailGroup.add(mul);
            }
        }
        return sailGroup;
    };

    const concertBaseY = L.podiumTopY - 0.04 * S;
    const concertPeakH = 19.6 * S * L.spireRatio;
    buildOperaSailShell('opera_concert_sail_1', concertGroup, {
        x: L.concertX, z: -2.2 * S, baseY: concertBaseY,
        w: 11.4 * S, h: concertPeakH, d: 10.6 * S, dirZ: 1, leanZ: 0.48, hasGlass: true, mullionCount: 4
    });
    buildOperaSailShell('opera_concert_sail_2', concertGroup, {
        x: L.concertX - 0.3 * S, z: 3.4 * S, baseY: concertBaseY,
        w: 9.8 * S, h: 15.6 * S * L.spireRatio, d: 8.8 * S, dirZ: 1, leanZ: 0.46, hasGlass: true, mullionCount: 3
    });
    buildOperaSailShell('opera_concert_sail_3', concertGroup, {
        x: L.concertX + 0.1 * S, z: -8.2 * S, baseY: concertBaseY,
        w: 10.2 * S, h: 14.4 * S * L.spireRatio, d: 9.0 * S, dirZ: -1, leanZ: 0.46, hasGlass: true, mullionCount: 3
    });
    buildOperaSailShell('opera_concert_sail_4', concertGroup, {
        x: L.concertX - 0.4 * S, z: 8.2 * S, baseY: concertBaseY,
        w: 8.2 * S, h: 10.2 * S * L.spireRatio, d: 7.0 * S, dirZ: 1, leanZ: 0.44, hasGlass: true, mullionCount: 3
    });

    buildOperaSailShell('opera_theatre_sail_1', theatreGroup, {
        x: L.theatreX, z: -3.2 * S, baseY: concertBaseY,
        w: 9.4 * S, h: 15.4 * S * L.spireRatio, d: 9.2 * S, dirZ: 1, leanZ: 0.46, hasGlass: true, mullionCount: 3
    });
    buildOperaSailShell('opera_theatre_sail_2', theatreGroup, {
        x: L.theatreX + 0.2 * S, z: 1.8 * S, baseY: concertBaseY,
        w: 8.2 * S, h: 12.2 * S * L.spireRatio, d: 7.8 * S, dirZ: 1, leanZ: 0.44, hasGlass: true, mullionCount: 3
    });
    buildOperaSailShell('opera_theatre_sail_3', theatreGroup, {
        x: L.theatreX - 0.1 * S, z: -8.6 * S, baseY: concertBaseY,
        w: 8.6 * S, h: 11.8 * S * L.spireRatio, d: 8.0 * S, dirZ: -1, leanZ: 0.44, hasGlass: true, mullionCount: 3
    });
    buildOperaSailShell('opera_theatre_sail_4', theatreGroup, {
        x: L.theatreX + 0.3 * S, z: 6.2 * S, baseY: concertBaseY,
        w: 6.8 * S, h: 8.4 * S * L.spireRatio, d: 6.0 * S, dirZ: 1, leanZ: 0.42, hasGlass: true, mullionCount: 2
    });

    if (L.hasBennelongPavilion) {
        const bennelongGroup = makeGroup('opera_bennelong_group');
        animGroup.add(bennelongGroup);
        const benPlinth = markNamedPart(makeMesh(
            'opera_bennelong_terrace',
            makeRoundedBox(7.2 * S, 0.9 * S, 7.6 * S, 0.10 * S, 1, 2.5),
            matGranite
        ));
        benPlinth.position.set(L.bennelongX, L.podiumTopY + 0.35 * S, L.bennelongZ);
        bennelongGroup.add(benPlinth);

        buildOperaSailShell('opera_bennelong_sail_1', bennelongGroup, {
            x: L.bennelongX, z: L.bennelongZ - 0.6 * S, baseY: L.podiumTopY + 0.72 * S,
            w: 6.2 * S, h: 7.4 * S * L.spireRatio, d: 5.8 * S, dirZ: 1, leanZ: 0.45, hasGlass: true, mullionCount: 2
        });
        buildOperaSailShell('opera_bennelong_sail_2', bennelongGroup, {
            x: L.bennelongX + 0.2 * S, z: L.bennelongZ + 2.0 * S, baseY: L.podiumTopY + 0.72 * S,
            w: 4.8 * S, h: 5.0 * S * L.spireRatio, d: 4.4 * S, dirZ: 1, leanZ: 0.42, hasGlass: false, mullionCount: 0
        });
    }

    const beaconY = concertBaseY + concertPeakH + 0.18 * S;
    const beaconZ = -2.2 * S + 10.6 * S * 0.48;
    const beacon = markNamedPart(makeMesh('opera_apex_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(L.concertX, beaconY, beaconZ);
    concertGroup.add(beacon);

    const flagBase = makeMesh('opera_flagpole_base', makeRoundedBox(0.9 * S, 0.55 * S, 0.9 * S, 0.08 * S, 1, 2.4), matSeawall);
    placeOnPlinth(flagBase, apron, { xRatio: -0.88, zRatio: -0.88, margin: 0.35 * S, embed: 0.04 * S });
    podiumGroup.add(flagBase);

    const flagPole = makeStrutBetween(
        'opera_maritime_flagpole',
        [flagBase.position.x, flagBase.position.y + 0.15 * S, flagBase.position.z],
        [flagBase.position.x, flagBase.position.y + 8.6 * S, flagBase.position.z],
        [L.rFlagPole, L.rFlagPole * 0.55],
        matBronze,
        { embed: 0.06 * S, radialSeg: 8 }
    );
    const flagFinial = makeMesh('opera_flagpole_finial', new THREE.SphereGeometry(0.24 * S, 8, 6), matBronze);
    flagFinial.position.set(flagBase.position.x, flagBase.position.y + 8.75 * S, flagBase.position.z);
    podiumGroup.add(flagPole, flagFinial);

    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.06 * S, 1, 2.4);
    for (const [bi, bx, bz] of [
        [1, -0.90, 0.88],
        [2, 0.90, 0.88],
        [3, -0.90, 0.12],
        [4, 0.90, 0.12],
        [5, -0.90, -0.52],
        [6, 0.90, -0.52],
        [7, -0.35, -0.90],
        [8, 0.35, -0.90]
    ]) {
        const bol = makeMesh(`opera_promenade_bollard_${bi}`, bollardGeo, matSeawall);
        placeOnPlinth(bol, apron, { xRatio: bx, zRatio: bz, margin: 0.25 * S, embed: 0.04 * S });
        podiumGroup.add(bol);
    }
    bollardGeo.dispose();

    const benchGeo = makeRoundedBox(2.2 * S, 0.52 * S, 0.72 * S, 0.08 * S, 1, 2.4);
    for (const [bi, bx, bz] of [
        [1, -0.55, 0.90],
        [2, 0.45, 0.90],
        [3, -0.88, -0.18],
        [4, 0.88, -0.18]
    ]) {
        const bench = makeMesh(`opera_promenade_bench_${bi}`, benchGeo, matRib);
        placeOnPlinth(bench, apron, { xRatio: bx, zRatio: bz, margin: 0.40 * S, embed: 0.04 * S });
        if (Math.abs(bx) > 0.8) bench.rotation.y = Math.PI * 0.5;
        podiumGroup.add(bench);
    }
    benchGeo.dispose();

    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.62 * S, 0.86 * S, 0.62 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fi, fx, fz] of [
            [1, -0.86, 0.62],
            [2, 0.86, 0.62],
            [3, -0.86, -0.25],
            [4, 0.86, -0.25],
            [5, -0.45, -0.86],
            [6, 0.45, -0.86]
        ]) {
            const housing = makeMesh(`opera_floodlight_${fi}`, lampGeo, matSeawall);
            placeOnPlinth(housing, apron, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            podiumGroup.add(housing);
            const lens = makeMesh(`opera_flood_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(housing.position.x, housing.position.y + 0.52 * S, housing.position.z);
            podiumGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [-1.4 * S, L.podiumTopY, stairStartZ + stairRun + 0.6 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [L.concertX, beaconY + 0.55 * S, beaconZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(podiumGroup, { name: 'col_opera_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(concertGroup, { name: 'col_opera_concert_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(theatreGroup, { name: 'col_opera_theatre', type: 'box', parentNode: animGroup, layer: 'architecture' });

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