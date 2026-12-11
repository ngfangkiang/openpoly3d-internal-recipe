// Asset: amusement_park_entrance_arch | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D Amusement Park Entrance Arch with twin ticket towers, arched marquee, central spire, and asymmetric clock annex.

export const meta = {
    id: 'amusement_park_entrance_arch',
    name: 'Amusement Park Entrance Arch',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'portal_arch'],
    sceneTags: ['amusement_park', 'entrance', 'arch', 'carnival', 'theme_park', 'landmark', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'royal_starlight', 'pastel_fairground'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Grand Arch', values: { colorway: 'carnival_crimson', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pastel Boardwalk Gate', values: { colorway: 'pastel_fairground', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Imperial Funfair Entry', values: { colorway: 'carnival_crimson', accentColor: '#FF9E2C', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Starlight Night Marquee', values: { colorway: 'royal_starlight', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Festival Arch', values: { colorway: 'royal_starlight', accentColor: '#FF3B6B', spireRatio: 1.1, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['carnival_ticket_booth', 'park_carousel_pavilion', 'festive_lamp_post', 'boardwalk_plaza_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'royal_starlight', 'pastel_fairground'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carnival_crimson: {
            stone: '#F6EFE2', primary: '#C93B4B', dark: '#3E4652',
            brass: '#D4A24C', cloth: '#E8525E', glow: '#FF9E2C', signBg: '#1F2433'
        },
        royal_starlight: {
            stone: '#EAEFF6', primary: '#2F6FD6', dark: '#293245',
            brass: '#D9B258', cloth: '#3B7DE8', glow: '#00E5FF', signBg: '#161D2E'
        },
        pastel_fairground: {
            stone: '#FFF7EC', primary: '#3B9E8C', dark: '#4B5563',
            brass: '#DFB062', cloth: '#F0758A', glow: '#FFBE42', signBg: '#273142'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        hasFloodlights,
        towerOffsetX: 7.4 * S,
        plinthStepW: 6.2 * S,
        plinthStepH: 0.45 * S,
        plinthW: 5.4 * S,
        plinthH: 1.45 * S,
        towerBaseW: 4.3 * S,
        towerH: 11.4 * S,
        towerD: 4.3 * S,
        cupolaH: 4.2 * S,
        archSpringY: 7.6 * S,
        archApexY: 13.4 * S,
        archDepthZ: 1.45 * S,
        marqueeW: 11.6 * S,
        marqueeH: 3.1 * S,
        marqueeD: 1.9 * S,
        marqueeBaseY: 13.2 * S,
        spireBaseW: 3.1 * S,
        spireH: 10.6 * S * spireRatio,
        rSpireTop: 0.24 * S,
        rBulb: 0.16 * S,
        rClock: 0.92 * S
    });

    const matStone = makeMat('mat_arch_cream', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_arch_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.06, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_arch_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_arch_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });

    const matMarqueeSign = makeCanvasDecal('mat_arch_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);

        ctx2d.fillStyle = glowHex;
        for (const sx of [64, w - 64]) {
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WONDER PARK', w * 0.5, h * 0.44, w - 180);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('GRAND CARNIVAL & FAIRGROUND', w * 0.5, h * 0.76, w - 180);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matClockFace = makeCanvasDecal('mat_arch_clock_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#293245';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.36, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.primary;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_cream) matByName.mat_arch_cream.color.set(p.stone);
        if (matByName.mat_arch_primary) matByName.mat_arch_primary.color.set(p.primary);
        if (matByName.mat_arch_dark) matByName.mat_arch_dark.color.set(p.dark);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_cloth) matByName.mat_arch_cloth.color.set(p.cloth);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.35);
            setNightEmissive(matByName.mat_arch_glow, g, 1.70);
        }
        if (matByName.mat_arch_marquee_sign) {
            setDayEmissive(matByName.mat_arch_marquee_sign, g, 0.25);
            setNightEmissive(matByName.mat_arch_marquee_sign, g, 1.35);
        }
    });

    const towerBaseY = L.plinthStepH + L.plinthH - 0.04 * S;
    const towerTopY = towerBaseY + L.towerH;

    const towerNodesL = [];
    const towerNodesR = [];
    const plinthMeshes = {};

    const stepGeo = makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepW, 0.08 * S, 1, 2.4);
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.5, 0.94);
    const towerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerBaseW, L.towerH, L.towerD, 0.14 * S, 2, 2.5, 0.88));
    const corniceGeo = makeRoundedBox(L.towerBaseW + 0.55 * S, 0.52 * S, L.towerD + 0.55 * S, 0.08 * S, 1, 2.4);
    const midBandGeo = makeRoundedBox(L.towerBaseW + 0.26 * S, 0.38 * S, L.towerD + 0.26 * S, 0.06 * S, 1, 2.4);
    const pilasterGeo = makeRoundedBox(0.56 * S, L.towerH * 0.92, 0.56 * S, 0.07 * S, 1, 2.4, 0.88);
    const boothRecessGeo = makeRecessedPanel(2.15 * S, 2.35 * S, 0.58 * S, 0.24 * S, 0.36 * S, 0.05 * S);
    const boothGlassGeo = makeRoundedBox(1.58 * S, 1.78 * S, 0.08 * S, 0.02 * S, 1, 2.3);
    const boothBackGlowGeo = makeRoundedBox(1.48 * S, 1.66 * S, 0.08 * S, 0.02 * S, 1, 2.3);
    const awningGeo = makeRoundedBox(2.55 * S, 0.42 * S, 1.15 * S, 0.09 * S, 2, 2.4, 0.72);
    const cupolaDrumGeo = makeLatheProfile([
        [0, 0], [1.65 * S, 0], [1.65 * S, 0.22 * S], [1.42 * S, 0.30 * S],
        [1.42 * S, 1.35 * S], [1.58 * S, 1.48 * S], [1.58 * S, 1.72 * S], [0, 1.72 * S]
    ], lodSeg(16, 12));
    const cupolaDomeGeo = makeLatheProfile([
        [0, 0], [1.50 * S, 0], [1.46 * S, 0.55 * S], [1.18 * S, 1.32 * S],
        [0.64 * S, 2.02 * S], [0.22 * S, 2.45 * S], [0.09 * S, 3.25 * S], [0, 3.35 * S]
    ], lodSeg(16, 12));
    const finialOrbGeo = new THREE.SphereGeometry(0.28 * S, lodSeg(10, 8), lodSeg(8, 6));
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.16 * S], [0.18 * S, 0.92 * S],
        [0.24 * S, 1.02 * S], [0.18 * S, 1.16 * S], [0, 1.18 * S]
    ], lodSeg(10, 8));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const tx = sx * L.towerOffsetX;
        const bucket = sx > 0 ? towerNodesL : towerNodesR;

        const step = makeMesh(`arch_tower_step_${sideTag}`, stepGeo, matDark);
        step.position.set(tx, L.plinthStepH * 0.5, 0);
        animGroup.add(step);
        bucket.push(step);

        const plinth = markNamedPart(makeMesh(`arch_tower_plinth_${sideTag}`, plinthGeo, matStone));
        plinth.position.set(tx, L.plinthStepH + L.plinthH * 0.5 - 0.02 * S, 0);
        animGroup.add(plinth);
        bucket.push(plinth);
        plinthMeshes[sideTag] = plinth;

        const shaft = markNamedPart(makeMesh(`arch_tower_shaft_${sideTag}`, towerShaftGeo, matStone));
        shaft.position.set(tx, towerBaseY + L.towerH * 0.5, 0);
        animGroup.add(shaft);
        bucket.push(shaft);

        const midBand = makeMesh(`arch_tower_band_${sideTag}`, midBandGeo, matPrimary);
        midBand.position.set(tx, towerBaseY + L.towerH * 0.44, 0);
        animGroup.add(midBand);

        const cornice = makeMesh(`arch_tower_cornice_${sideTag}`, corniceGeo, matBrass);
        cornice.position.set(tx, towerTopY - 0.10 * S, 0);
        animGroup.add(cornice);
        bucket.push(cornice);

        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const pil = makeMesh(`arch_pilaster_${sideTag}_${cx > 0 ? 'o' : 'i'}_${cz > 0 ? 'f' : 'b'}`, pilasterGeo, matPrimary);
                pil.position.set(tx + cx * (L.towerBaseW * 0.46), towerBaseY + L.towerH * 0.48, cz * (L.towerD * 0.46));
                animGroup.add(pil);
            }
        }

        for (const [faceTag, fz, rotY] of [['f', 1, 0], ['b', -1, Math.PI]]) {
            const boothZ = fz * (L.towerD * 0.5 + 0.06 * S);
            const booth = markNamedPart(makeMesh(`arch_ticket_booth_${sideTag}_${faceTag}`, boothRecessGeo, matDark));
            booth.position.set(tx, towerBaseY + 1.55 * S, boothZ);
            booth.rotation.y = rotY;
            animGroup.add(booth);

            const backGlow = makeMesh(`arch_booth_glow_${sideTag}_${faceTag}`, boothBackGlowGeo, matGlow, false);
            backGlow.position.set(tx, towerBaseY + 1.55 * S, boothZ - fz * 0.04 * S);
            animGroup.add(backGlow);

            const glass = makeMesh(`arch_booth_glass_${sideTag}_${faceTag}`, boothGlassGeo, matGlass, false);
            glass.position.set(tx, towerBaseY + 1.55 * S, boothZ + fz * 0.10 * S);
            animGroup.add(glass);

            const awning = makeMesh(`arch_booth_awning_${sideTag}_${faceTag}`, awningGeo, matCloth);
            awning.position.set(tx, towerBaseY + 2.92 * S, fz * (L.towerD * 0.5 + 0.52 * S));
            awning.rotation.x = fz * 0.16;
            animGroup.add(awning);
        }

        const drum = markNamedPart(makeMesh(`arch_cupola_drum_${sideTag}`, cupolaDrumGeo, matStone));
        drum.position.set(tx, towerTopY + 0.12 * S, 0);
        animGroup.add(drum);
        bucket.push(drum);

        const dome = markNamedPart(makeMesh(`arch_cupola_dome_${sideTag}`, cupolaDomeGeo, matPrimary));
        dome.position.set(tx, towerTopY + 1.80 * S, 0);
        animGroup.add(dome);
        bucket.push(dome);

        const orb = makeMesh(`arch_cupola_finial_${sideTag}`, finialOrbGeo, matBrass);
        orb.position.set(tx, towerTopY + 5.18 * S, 0);
        animGroup.add(orb);

        for (const [bi, bx, bz] of [[1, -0.78, 0.80], [2, 0.78, 0.80]]) {
            const bol = makeMesh(`arch_plaza_bollard_${sideTag}_${bi}`, bollardGeo, matBrass);
            placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }

    stepGeo.dispose(); plinthGeo.dispose(); towerShaftGeo.dispose(); corniceGeo.dispose();
    midBandGeo.dispose(); pilasterGeo.dispose(); boothRecessGeo.dispose(); boothGlassGeo.dispose();
    boothBackGlowGeo.dispose(); awningGeo.dispose(); cupolaDrumGeo.dispose(); cupolaDomeGeo.dispose();
    finialOrbGeo.dispose(); bollardGeo.dispose();

    const archSpanHalfX = L.towerOffsetX - L.towerBaseW * 0.36;
    const archRiseH = L.archApexY - L.archSpringY;
    const archPoints = [];
    const archSegs = 14;
    for (let i = 0; i <= archSegs; i++) {
        const u = i / archSegs;
        const theta = Math.PI * (1 - u);
        const ax = Math.cos(theta) * archSpanHalfX;
        const ay = L.archSpringY + Math.sin(theta) * archRiseH;
        archPoints.push([ax, ay, 0]);
    }

    const archNodes = [];
    const girderGeo = makeTaperedTube(archPoints, 0.44 * S, lodSeg(22, 14), lodSeg(10, 8), {
        profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
    });
    for (const [gi, gz] of [['f', L.archDepthZ * 0.5], ['b', -L.archDepthZ * 0.5]]) {
        const girder = markNamedPart(makeMesh(`arch_main_girder_${gi}`, girderGeo, matPrimary));
        girder.position.set(0, 0, gz);
        animGroup.add(girder);
        archNodes.push(girder);
    }
    girderGeo.dispose();

    const soffitGeo = makeTaperedTube(archPoints, 0.24 * S, lodSeg(20, 14), lodSeg(8, 6), {
        profile: 'round'
    });
    const soffitTrim = makeMesh('arch_inner_brass_rib', soffitGeo, matBrass);
    soffitTrim.position.set(0, -0.34 * S, 0);
    animGroup.add(soffitTrim);
    soffitGeo.dispose();

    for (let si = 1; si < archSegs; si += 2) {
        const p = archPoints[si];
        const tieStrut = makeStrutBetween(
            `arch_cross_brace_${si}`,
            [p[0], p[1], -L.archDepthZ * 0.5],
            [p[0], p[1], L.archDepthZ * 0.5],
            0.12 * S,
            matBrass,
            { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
        archNodes.push(tieStrut);

        if (p[1] < L.marqueeBaseY - 0.35 * S && Math.abs(p[0]) < L.marqueeW * 0.46) {
            makeStrutBetween(
                `arch_spandrel_strut_${si}`,
                [p[0], p[1], 0],
                [p[0], L.marqueeBaseY + 0.15 * S, 0],
                0.14 * S,
                matBrass,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const marqueeCenterY = L.marqueeBaseY + L.marqueeH * 0.5;
    const marqueeBox = markNamedPart(makeMesh(
        'arch_marquee_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.14 * S, 2, 2.5)),
        matPrimary
    ));
    marqueeBox.position.set(0, marqueeCenterY, 0);
    animGroup.add(marqueeBox);
    archNodes.push(marqueeBox);

    const marqueeTrimGeo = makeRoundedBox(L.marqueeW + 0.46 * S, 0.34 * S, L.marqueeD + 0.36 * S, 0.07 * S, 1, 2.4);
    const marqueeBotTrim = makeMesh('arch_marquee_trim_bot', marqueeTrimGeo, matBrass);
    marqueeBotTrim.position.set(0, L.marqueeBaseY + 0.10 * S, 0);
    const marqueeTopTrim = makeMesh('arch_marquee_trim_top', marqueeTrimGeo, matBrass);
    marqueeTopTrim.position.set(0, L.marqueeBaseY + L.marqueeH - 0.10 * S, 0);
    animGroup.add(marqueeBotTrim, marqueeTopTrim);
    marqueeTrimGeo.dispose();

    mountSurfaceDecal('arch_marquee_sign_front', marqueeBox, matMarqueeSign, [L.marqueeW * 0.86, L.marqueeH * 0.72], {
        face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('arch_marquee_sign_back', marqueeBox, matMarqueeSign, [L.marqueeW * 0.86, L.marqueeH * 0.72], {
        face: '-z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    const bulbCount = 5 + L.tierSegments;
    for (let bi = 0; bi < bulbCount; bi++) {
        const bx = -L.marqueeW * 0.44 + (bi / (bulbCount - 1)) * (L.marqueeW * 0.88);
        for (const [sideKey, bz] of [['f', L.marqueeD * 0.5 + 0.10 * S], ['b', -(L.marqueeD * 0.5 + 0.10 * S)]]) {
            const bulb = makeMesh(`arch_marquee_bulb_${sideKey}_${bi + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, L.marqueeBaseY + L.marqueeH + 0.14 * S, bz);
            animGroup.add(bulb);
        }
    }
    bulbGeo.dispose();

    const spireBaseY = L.marqueeBaseY + L.marqueeH - 0.06 * S;
    const spirePedH = 1.45 * S;
    const spireNodes = [];

    const spirePed = markNamedPart(makeMesh(
        'arch_spire_pedestal',
        makeRoundedBox(L.spireBaseW + 0.55 * S, spirePedH, L.marqueeD + 0.25 * S, 0.12 * S, 2, 2.5, 0.86),
        matStone
    ));
    spirePed.position.set(0, spireBaseY + spirePedH * 0.5, 0);
    animGroup.add(spirePed);
    spireNodes.push(spirePed);

    const spireShaftBaseY = spireBaseY + spirePedH - 0.05 * S;
    const spireShaftH = L.spireH - spirePedH;
    const spireShaft = markNamedPart(makeMesh(
        'arch_central_spire',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.spireBaseW * 0.46, 0],
            [L.spireBaseW * 0.38, spireShaftH * 0.28],
            [L.spireBaseW * 0.26, spireShaftH * 0.62],
            [L.rSpireTop, spireShaftH * 0.94],
            [0, spireShaftH]
        ], lodSeg(12, 8))),
        matStone
    ));
    spireShaft.position.set(0, spireShaftBaseY, 0);
    animGroup.add(spireShaft);
    spireNodes.push(spireShaft);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.spireBaseW * 0.44) * (1 - 0.72 * t) + 0.06 * S,
        spireShaftBaseY + 0.45 * S,
        spireShaftBaseY + spireShaftH * 0.86,
        { turns: 1.75, samples: 28, thickness: 0.12 * S, width: 0.28 * S, embed: 0.03 * S }
    );
    animGroup.add(markNamedPart(makeMesh('arch_spire_helical_trim', ribbonGeo, matBrass)));
    ribbonGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [1.0, 0], [1.05, 0.14 * S], [1.0, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(12, 8));
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const u = ti / (L.tierSegments + 1);
        const rCollar = L.spireBaseW * (0.45 * (1 - 0.68 * u)) + 0.14 * S;
        const collar = makeMesh(`arch_spire_tier_ring_${ti}`, collarGeo, ti % 2 === 1 ? matPrimary : matBrass);
        collar.scale.set(rCollar, 1, rCollar);
        collar.position.set(0, spireShaftBaseY + spireShaftH * u, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const spireTipY = spireShaftBaseY + spireShaftH;
    const starPts = [];
    for (let si = 0; si < 10; si++) {
        const ang = (si / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rStar = si % 2 === 0 ? 1.45 * S : 0.62 * S;
        starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.34 * S, 0.06 * S, { bevelSegments: 2 }));
    const starCrest = markNamedPart(makeMesh('arch_crown_star', starGeo, matBrass));
    starCrest.position.set(0, spireTipY + 0.88 * S, 0);
    animGroup.add(starCrest);
    spireNodes.push(starCrest);
    starGeo.dispose();

    const beacon = makeMesh('arch_spire_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matGlow, false);
    beacon.position.set(0, spireTipY + 2.42 * S, 0);
    animGroup.add(beacon);

    // Asymmetric Hero Accent 1 (+X Left Tower): Vintage Clock Dial Housing + Pennant Mast
    const clockX = L.towerOffsetX;
    const clockY = towerBaseY + L.towerH * 0.72;
    const clockHousing = markNamedPart(makeMesh(
        'arch_clock_housing_l',
        makeLatheProfile([
            [0, 0], [L.rClock * 1.12, 0], [L.rClock * 1.16, 0.18 * S],
            [L.rClock * 1.08, 0.38 * S], [0, 0.38 * S]
        ], lodSeg(16, 12)),
        matBrass
    ));
    clockHousing.rotation.x = Math.PI * 0.5;
    clockHousing.position.set(clockX, clockY, L.towerD * 0.5 - 0.04 * S);
    animGroup.add(clockHousing);

    mountSurfaceDecal('arch_clock_dial_l', clockHousing, matClockFace, [L.rClock * 1.82, L.rClock * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
    });

    const mastX = L.towerOffsetX + L.towerBaseW * 0.52;
    makeStrutBetween(
        'arch_pennant_mast_l',
        [mastX, towerBaseY + L.towerH * 0.56, 0],
        [mastX + 0.45 * S, towerTopY + 3.45 * S, 0],
        [0.10 * S, 0.06 * S],
        matBrass,
        { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'arch_pennant_bracket_l',
        [L.towerOffsetX + L.towerBaseW * 0.35, towerTopY - 0.45 * S, 0],
        [mastX + 0.18 * S, towerTopY - 0.10 * S, 0],
        0.09 * S,
        matDark,
        { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
    );
    const flagGeo = makeSubdividedSheet(2.3 * S, 0.92 * S, 0.04 * S, {
        segX: 8, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.25, centered: false
    });
    flagGeo.rotateZ(-Math.PI * 0.5);
    const flagRig = bindAutoSkinByAxis('arch_pennant_flag_l', flagGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag_l', axis: 'x', parent: animGroup, ignoreGroundAlign: true
    });
    flagRig.group.position.set(mastX + 0.42 * S, towerTopY + 3.25 * S, 0);
    flagGeo.dispose();

    // Asymmetric Hero Accent 2 (-X Right Tower): VIP Express Side Canopy Annex
    const vipX = -L.towerOffsetX - L.towerBaseW * 0.5 - 1.15 * S;
    const vipCanopy = markNamedPart(makeMesh(
        'arch_vip_canopy_r',
        makeRoundedBox(2.45 * S, 0.48 * S, 3.4 * S, 0.10 * S, 2, 2.4, 0.78),
        matCloth
    ));
    vipCanopy.position.set(vipX, towerBaseY + 3.85 * S, 0);
    vipCanopy.rotation.z = 0.12;
    animGroup.add(vipCanopy);

    for (const [vi, vz] of [[1, 1.35 * S], [2, -1.35 * S]]) {
        makeStrutBetween(
            `arch_vip_brace_r_${vi}`,
            [-L.towerOffsetX - L.towerBaseW * 0.45, towerBaseY + 2.35 * S, vz],
            [vipX - 0.65 * S, towerBaseY + 3.68 * S, vz],
            0.09 * S,
            matBrass,
            { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
    }

    if (L.hasFloodlights) {
        const lampBodyGeo = makeRoundedBox(0.56 * S, 0.88 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const lampLensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const sideTag of ['l', 'r']) {
            const hostPlinth = plinthMeshes[sideTag];
            for (const [li, fx, fz] of [[1, -0.76, -0.78], [2, 0.76, -0.78]]) {
                const post = makeMesh(`arch_floodlight_${sideTag}_${li}`, lampBodyGeo, matDark);
                placeOnPlinth(post, hostPlinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
                animGroup.add(post);
                const lens = makeMesh(`arch_flood_lens_${sideTag}_${li}`, lampLensGeo, matGlow, false);
                lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
                animGroup.add(lens);
            }
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.05 * S, 2.4 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 2.85 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount_l', animGroup, [L.towerOffsetX, towerBaseY + L.towerH * 0.52, L.towerD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount_r', animGroup, [-L.towerOffsetX, towerBaseY + L.towerH * 0.52, L.towerD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(towerNodesL, { name: 'col_arch_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodesR, { name: 'col_arch_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archNodes, { name: 'col_arch_marquee_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireNodes, { name: 'col_arch_central_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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