// Asset: stepped_feathered_serpent_obsidian_temple | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Monumental stepped volcanic-obsidian ziggurat with twin feathered-serpent balustrades, jade plumage, and summit sanctuary.
// Static diorama with hero asymmetry, 512px Mesoamerican glyph plaques, and localized ritual fire glow.

export const meta = {
    id: 'stepped_feathered_serpent_obsidian_temple',
    name: 'Stepped Feathered-Serpent Obsidian Temple',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['temple', 'pyramid', 'obsidian', 'feathered_serpent', 'mesoamerican', 'ruins', 'architecture', 'vinyl_chibi'],
    region: ['mesoamerica'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_jade', options: ['obsidian_jade', 'volcanic_amber', 'moonlit_turquoise'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.6, step: 0.2 },
        tierCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSerpentBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Jade Temple',
            values: { colorway: 'obsidian_jade', accentColor: '', footprintWidth: 6.4, tierCount: 4, hasSerpentBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Jungle Shrine',
            values: { colorway: 'obsidian_jade', accentColor: '', footprintWidth: 5.4, tierCount: 3, hasSerpentBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Five-Tier Ziggurat',
            values: { colorway: 'volcanic_amber', accentColor: '', footprintWidth: 7.6, tierCount: 5, hasSerpentBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Ritual Vigil',
            values: { colorway: 'moonlit_turquoise', accentColor: '#00E5FF', footprintWidth: 6.6, tierCount: 4, hasSerpentBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Monolith Pyramid',
            values: { colorway: 'volcanic_amber', accentColor: '#FF9E2C', footprintWidth: 7.0, tierCount: 5, hasSerpentBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'feathered_serpent_stone_stele',
        'obsidian_ritual_brazier_altar',
        'mesoamerican_jade_sun_calendar',
        'jungle_overgrown_stone_archway'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, placeOnPlinth, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_jade', 'volcanic_amber', 'moonlit_turquoise'], 'obsidian_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 5.4, 7.6, 6.4);
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasSerpentBraziers = options.hasSerpentBraziers !== undefined ? Boolean(options.hasSerpentBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, tierCount, hasSerpentBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_jade: {
            obsidian: '#252934',
            stone: '#6B7078',
            gold: '#D4A24C',
            jade: '#2E8B6E',
            foliage: '#3B7A4A',
            glow: '#FF9E2C'
        },
        volcanic_amber: {
            obsidian: '#1E1C22',
            stone: '#5E5450',
            gold: '#C97A3D',
            jade: '#A63A3A',
            foliage: '#4B6B3C',
            glow: '#FF6A2B'
        },
        moonlit_turquoise: {
            obsidian: '#1D2436',
            stone: '#878E9A',
            gold: '#B8C4D0',
            jade: '#289BB0',
            foliage: '#2F6E5E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = footprintWidth * S;
    const baseD = footprintWidth * S;
    const tierH = 0.96 * S;
    const tierStepW = (baseW * 0.44) / Math.max(tierCount, 1);
    const tierStepD = (baseD * 0.44) / Math.max(tierCount, 1);
    const topTierW = baseW - (tierCount - 1) * tierStepW;
    const topTierD = baseD - (tierCount - 1) * tierStepD;
    const plinthH = 0.34 * S;
    const summitY = plinthH - 0.02 * S + tierCount * tierH;

    const L = strictLayout({
        S,
        tierCount,
        plinthW: baseW + 1.80 * S,
        plinthH,
        plinthD: baseD + 1.95 * S,
        baseW,
        baseD,
        tierH,
        tierStepW,
        tierStepD,
        topTierW,
        topTierD,
        corniceH: 0.16 * S,
        summitY,
        stairW: Math.min(1.68 * S, topTierW * 0.46),
        alfardaW: 0.34 * S,
        zStairBot: baseD * 0.5 + 0.54 * S,
        zStairTop: topTierD * 0.5 * 0.85 + 0.04 * S,
        shrineW: topTierW * 0.62,
        shrineD: topTierD * 0.58,
        shrineH: 1.56 * S,
        combH: 0.92 * S
    });

    const matObsidian = makeMat('mat_temple_obsidian', 'stone_mineral', {
        color: pal.obsidian,
        roughness: 0.34,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_temple_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matJade = makeMat('mat_temple_jade', 'primary_surface', {
        color: pal.jade,
        roughness: 0.22,
        metalness: 0.08,
        surfaceFinish: 'glossy'
    });
    const matFoliage = makeMat('mat_temple_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.84,
        metalness: 0.02
    });
    const matDarkRecess = makeMat('mat_temple_recess', 'secondary_trim', {
        color: '#14171E',
        roughness: 0.86,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_temple_ritual_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_obsidian) matByName.mat_temple_obsidian.color.set(p.obsidian);
        if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_jade) matByName.mat_temple_jade.color.set(p.jade);
        if (matByName.mat_temple_foliage) matByName.mat_temple_foliage.color.set(p.foliage);
        if (matByName.mat_temple_ritual_glow) {
            matByName.mat_temple_ritual_glow.color.set(g);
            setDayEmissive(matByName.mat_temple_ritual_glow, g, 0.30);
            setNightEmissive(matByName.mat_temple_ritual_glow, g, 1.55);
        }
    });

    const pyramidGroup = animGroup;

    const plinth = markNamedPart(makeMesh(
        'temple_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pyramidGroup.add(plinth);

    const plinthTrim = makeMesh(
        'temple_plinth_gold_trim',
        makeRoundedBox(L.baseW + 0.34 * S, 0.10 * S, L.baseD + 0.34 * S, 0.03 * S, 1, 2.5),
        matGold
    );
    plinthTrim.position.set(0, L.plinthH + 0.03 * S, 0);
    pyramidGroup.add(plinthTrim);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.tierH * 0.84, 0.32 * S, 0.04 * S, 1, 2.45));
    const tierMeshes = [];
    for (let i = 0; i < L.tierCount; i++) {
        const tw = L.baseW - i * L.tierStepW;
        const td = L.baseD - i * L.tierStepD;
        const ty0 = L.plinthH - 0.02 * S + i * L.tierH;
        const taludGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, L.tierH + 0.02 * S, td, 0.08 * S, 2, 2.38, 0.86));
        const talud = markNamedPart(makeMesh(`temple_tier_${i + 1}_talud`, taludGeo, matObsidian));
        talud.position.set(0, ty0 + L.tierH * 0.5, 0);
        pyramidGroup.add(talud);
        taludGeo.dispose();
        tierMeshes.push(talud);

        const cw = tw * 0.86 + 0.16 * S;
        const cd = td * 0.86 + 0.16 * S;
        const corniceGeo = makeRoundedBox(cw, L.corniceH, cd, 0.04 * S, 1, 2.5);
        const cornice = makeMesh(`temple_tier_${i + 1}_cornice`, corniceGeo, i % 2 === 0 ? matGold : matJade);
        cornice.position.set(0, ty0 + L.tierH - L.corniceH * 0.38, 0);
        pyramidGroup.add(cornice);
        corniceGeo.dispose();

        const qOffX = tw * 0.455;
        const qOffZ = td * 0.455;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const quoin = makeMesh(`temple_tier_${i + 1}_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
                quoin.position.set(sx * qOffX, ty0 + L.tierH * 0.44, sz * qOffZ);
                pyramidGroup.add(quoin);
            }
        }
    }
    quoinGeo.dispose();

    const reliefGeo = makeRecessedPanel(L.baseW * 0.36, L.tierH * 0.62, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S);
    const reliefY = L.plinthH + L.tierH * 0.46;
    for (const [ri, rx, rz, ry] of [
        [1, 0, -(L.baseD * 0.5 * 0.93 + 0.04 * S), Math.PI],
        [2, L.baseW * 0.5 * 0.93 + 0.04 * S, 0, Math.PI * 0.5],
        [3, -(L.baseW * 0.5 * 0.93 + 0.04 * S), 0, -Math.PI * 0.5]
    ]) {
        const rel = makeMesh(`temple_tier1_relief_${ri}`, reliefGeo, matStone);
        rel.position.set(rx, reliefY, rz);
        rel.rotation.y = ry;
        pyramidGroup.add(rel);
    }
    reliefGeo.dispose();

    const numSteps = L.tierCount * 3;
    const totalRise = L.summitY - L.plinthH;
    const totalRun = L.zStairBot - L.zStairTop;
    const stepH = totalRise / numSteps;
    const stepRun = totalRun / numSteps;
    for (let k = 0; k < numSteps; k++) {
        const sy = L.plinthH + (k + 0.5) * stepH;
        const szFront = L.zStairBot - k * stepRun;
        const sd = stepRun + 0.48 * S;
        const stepGeo = makeRoundedBox(L.stairW - 0.02 * S, stepH + 0.015 * S, sd, 0.02 * S, 1, 2.55);
        const stepMesh = makeMesh(`temple_stair_step_${k + 1}`, stepGeo, k % 3 === 0 ? matStone : matObsidian);
        stepMesh.position.set(0, sy, szFront - sd * 0.5);
        pyramidGroup.add(stepMesh);
        stepGeo.dispose();
    }

    const alfardaPts = [
        [L.zStairTop - 0.42 * S, L.plinthH - 0.02 * S],
        [L.zStairBot + 0.06 * S, L.plinthH - 0.02 * S],
        [L.zStairBot + 0.06 * S, L.plinthH + 0.42 * S],
        [L.zStairTop + 0.04 * S, L.summitY + 0.26 * S],
        [L.zStairTop - 0.42 * S, L.summitY + 0.26 * S]
    ];
    const alfardaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(alfardaPts, L.alfardaW, 0.028 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const serpentSpinePts = [];
    for (let si = 0; si <= 6; si++) {
        const u = si / 6;
        const zSp = L.zStairBot - u * (L.zStairBot - L.zStairTop);
        const ySp = L.plinthH + 0.44 * S + u * (L.summitY - L.plinthH - 0.16 * S) + Math.sin(u * Math.PI * 3) * 0.04 * S;
        serpentSpinePts.push([0, ySp, zSp]);
    }
    const spineGeo = makeTaperedTube(serpentSpinePts, [0.11 * S, 0.10 * S, 0.095 * S, 0.09 * S, 0.085 * S, 0.075 * S, 0.055 * S], 18, 7, { profile: 'd_trim', normalHint: [0, 1, 0] });

    const pedGeo = makeRoundedBox(0.56 * S, 0.34 * S, 0.62 * S, 0.05 * S, 1, 2.45);
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.56 * S, 0.06 * S, 2, 2.35, 0.86));
    const jawGeo = makeRoundedBox(0.42 * S, 0.14 * S, 0.48 * S, 0.04 * S, 1, 2.4);
    const fangGeo = new THREE.ConeGeometry(0.032 * S, 0.12 * S, 6);
    const rEye = 0.055 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
    const plumeGeo = makeRoundedBox(0.11 * S, 0.34 * S, 0.08 * S, 0.03 * S, 1, 2.4, 0.72);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.stairW * 0.5 + L.alfardaW * 0.5 - 0.02 * S);
        const alfarda = markNamedPart(makeMesh(`temple_balustrade_${sideTag}`, alfardaGeo, matObsidian));
        alfarda.position.set(ax, 0, 0);
        pyramidGroup.add(alfarda);

        const spine = makeMesh(`serpent_body_spine_${sideTag}`, spineGeo, matJade);
        spine.position.set(ax, 0, 0);
        pyramidGroup.add(spine);

        const hz = L.zStairBot + 0.18 * S;
        const ped = makeMesh(`serpent_pedestal_${sideTag}`, pedGeo, matStone);
        ped.position.set(ax, L.plinthH + 0.15 * S, hz);
        pyramidGroup.add(ped);

        const snout = markNamedPart(makeMesh(`serpent_head_snout_${sideTag}`, snoutGeo, matObsidian));
        snout.position.set(ax, L.plinthH + 0.50 * S, hz + 0.08 * S);
        pyramidGroup.add(snout);

        const jaw = makeMesh(`serpent_head_jaw_${sideTag}`, jawGeo, matStone);
        jaw.position.set(ax, L.plinthH + 0.32 * S, hz + 0.06 * S);
        pyramidGroup.add(jaw);

        for (const fx of [-0.12 * S, 0.12 * S]) {
            const fang = makeMesh(`serpent_fang_${sideTag}_${fx > 0 ? 'a' : 'b'}`, fangGeo, matGold);
            fang.position.set(ax + fx, L.plinthH + 0.37 * S, hz + 0.28 * S);
            fang.rotation.x = Math.PI;
            pyramidGroup.add(fang);
        }

        for (const ex of [-0.21 * S, 0.21 * S]) {
            const eye = makeMesh(`serpent_eye_${sideTag}_${ex > 0 ? 'a' : 'b'}`, eyeGeo, matGlow, false);
            eye.position.set(ax + ex, L.plinthH + 0.56 * S, hz + 0.14 * S);
            pyramidGroup.add(eye);
        }

        for (let pi = 0; pi < 5; pi++) {
            const ang = -1.1 + (pi / 4) * 2.2;
            const plume = makeMesh(`serpent_plume_${sideTag}_${pi + 1}`, plumeGeo, pi % 2 === 0 ? matJade : matGold);
            plume.position.set(
                ax + Math.sin(ang) * 0.28 * S,
                L.plinthH + 0.54 * S + Math.cos(ang) * 0.26 * S,
                hz - 0.14 * S
            );
            plume.rotation.z = -ang;
            plume.rotation.x = -0.22;
            pyramidGroup.add(plume);
        }
    }
    alfardaGeo.dispose(); spineGeo.dispose(); pedGeo.dispose();
    snoutGeo.dispose(); jawGeo.dispose(); fangGeo.dispose();
    eyeGeo.dispose(); plumeGeo.dispose();

    const shrineBaseY = L.summitY - 0.03 * S;
    const shrineWalls = markNamedPart(makeMesh(
        'temple_summit_sanctuary',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shrineW, L.shrineH, L.shrineD, 0.08 * S, 2, 2.38, 0.88)),
        matObsidian
    ));
    shrineWalls.position.set(0, shrineBaseY + L.shrineH * 0.5, -0.06 * S);
    pyramidGroup.add(shrineWalls);

    const shrineCornice = makeMesh(
        'temple_sanctuary_cornice',
        makeRoundedBox(L.shrineW * 0.94 + 0.20 * S, 0.22 * S, L.shrineD * 0.94 + 0.20 * S, 0.05 * S, 1, 2.45),
        matGold
    );
    shrineCornice.position.set(0, shrineBaseY + L.shrineH - 0.06 * S, -0.06 * S);
    pyramidGroup.add(shrineCornice);

    const doorW = L.shrineW * 0.48;
    const doorH = L.shrineH * 0.72;
    const shrineDoor = markNamedPart(makeMesh(
        'temple_sanctuary_doorway',
        makeRecessedPanel(doorW, doorH, 0.34 * S, 0.13 * S, 0.24 * S, 0.024 * S),
        matStone
    ));
    shrineDoor.position.set(0, shrineBaseY + doorH * 0.5 + 0.02 * S, -0.06 * S + L.shrineD * 0.45 + 0.08 * S);
    pyramidGroup.add(shrineDoor);

    const doorBackdrop = makeMesh(
        'temple_sanctuary_interior_void',
        makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.06 * S, 0.01 * S, 1, 2.5),
        matDarkRecess,
        false
    );
    doorBackdrop.position.set(0, shrineBaseY + doorH * 0.5 + 0.02 * S, shrineDoor.position.z - 0.08 * S);
    pyramidGroup.add(doorBackdrop);

    const altarPlinth = makeMesh(
        'temple_summit_altar',
        makeRoundedBox(doorW * 0.54, 0.38 * S, 0.32 * S, 0.03 * S, 1, 2.45),
        matGold
    );
    altarPlinth.position.set(0, shrineBaseY + 0.20 * S, shrineDoor.position.z + 0.02 * S);
    pyramidGroup.add(altarPlinth);

    const altarOrb = makeMesh(
        'temple_sacred_fire_core',
        new THREE.OctahedronGeometry(0.16 * S, 1),
        matGlow,
        false
    );
    altarOrb.position.set(0, shrineBaseY + 0.54 * S, shrineDoor.position.z + 0.02 * S);
    pyramidGroup.add(altarOrb);

    const combBaseY = shrineBaseY + L.shrineH + 0.04 * S;
    const roofComb = markNamedPart(makeMesh(
        'temple_roof_comb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shrineW * 0.78, L.combH, 0.34 * S, 0.05 * S, 2, 2.42, 0.78)),
        matObsidian
    ));
    roofComb.position.set(0, combBaseY + L.combH * 0.5, -0.06 * S);
    pyramidGroup.add(roofComb);

    const merlonGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.26 * S, 0.03 * S, 1, 2.45);
    for (const [mi, mx] of [[1, -L.shrineW * 0.26], [2, 0], [3, L.shrineW * 0.26]]) {
        const mMesh = makeMesh(`temple_comb_merlon_${mi}`, merlonGeo, mi === 2 ? matGold : matJade);
        mMesh.position.set(mx, combBaseY + L.combH + (mi === 2 ? 0.16 * S : 0.10 * S), -0.06 * S);
        pyramidGroup.add(mMesh);
    }
    merlonGeo.dispose();

    const glyphMat = makeCanvasDecal('mat_temple_sun_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.obsidian,
            primaryColor: pal.gold,
            accentColor: pal.jade
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('temple_comb_sun_medallion', roofComb, glyphMat, [L.combH * 0.76, L.combH * 0.76], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.014 * S,
        parent: pyramidGroup
    });

    const steleX = L.baseW * 0.5 + 0.42 * S;
    const steleZ = L.baseD * 0.18;
    const steleMesh = markNamedPart(makeMesh(
        'temple_flank_carved_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.42 * S, 0.62 * S, 0.05 * S, 2, 2.4, 0.88)),
        matStone
    ));
    steleMesh.position.set(steleX, L.plinthH + 0.68 * S, steleZ);
    steleMesh.rotation.z = -0.04 + (rand() - 0.5) * 0.03;
    pyramidGroup.add(steleMesh);

    const bushGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.84, scaleZ: 1.15, seed: 17 });
    for (const [bi, bx, by, bz, bs] of [
        [1, steleX - 0.06 * S, L.plinthH + 0.28 * S, steleZ - 0.64 * S, 1.05],
        [2, steleX + 0.10 * S, L.plinthH + 0.22 * S, steleZ + 0.56 * S, 0.82],
        [3, -(L.baseW * 0.5 + 0.38 * S), L.plinthH + 0.24 * S, -(L.baseD * 0.30), 0.94]
    ]) {
        const bush = makeMesh(`temple_jungle_foliage_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, by, bz);
        bush.scale.setScalar(bs);
        pyramidGroup.add(bush);
    }
    bushGeo.dispose();

    const gongX = -(L.baseW * 0.5 + 0.44 * S);
    const gongZ = L.baseD * 0.14;
    const gongFrameTopY = L.plinthH + 1.18 * S;
    for (const dz of [-0.34 * S, 0.34 * S]) {
        makeStrutBetween(
            `temple_gong_post_${dz > 0 ? 'f' : 'b'}`,
            [gongX, L.plinthH - 0.02 * S, gongZ + dz],
            [gongX, gongFrameTopY, gongZ + dz],
            0.045 * S,
            matObsidian,
            { parent: pyramidGroup, embed: 0.02 * S }
        );
    }
    makeStrutBetween(
        'temple_gong_crossbar',
        [gongX, gongFrameTopY, gongZ - 0.44 * S],
        [gongX, gongFrameTopY, gongZ + 0.44 * S],
        0.045 * S,
        matGold,
        { parent: pyramidGroup, embed: 0.02 * S }
    );
    const gongDisc = markNamedPart(makeMesh(
        'temple_ritual_gong',
        new THREE.CylinderGeometry(0.28 * S, 0.28 * S, 0.06 * S, 14),
        matGold
    ));
    gongDisc.rotation.z = Math.PI * 0.5;
    gongDisc.position.set(gongX, L.plinthH + 0.72 * S, gongZ);
    pyramidGroup.add(gongDisc);
    makeStrutBetween(
        'temple_gong_hanger',
        [gongX, gongFrameTopY, gongZ],
        [gongX, L.plinthH + 0.98 * S, gongZ],
        0.018 * S,
        matGold,
        { parent: pyramidGroup, embed: 0.02 * S }
    );

    if (hasSerpentBraziers) {
        const brazierBaseGeo = makeRoundedBox(0.52 * S, 0.64 * S, 0.52 * S, 0.06 * S, 1, 2.45, 0.84);
        const brazierBowlGeo = makeRoundedBox(0.62 * S, 0.18 * S, 0.62 * S, 0.04 * S, 1, 2.4, 1.16);
        const flameGeo = new THREE.ConeGeometry(0.16 * S, 0.38 * S, 7);
        for (const [bIdx, rx, rz] of [[1, -0.86, 0.86], [2, 0.86, 0.86], [3, -0.86, -0.86], [4, 0.86, -0.86]]) {
            const bBase = markNamedPart(makeMesh(`temple_corner_brazier_${bIdx}`, brazierBaseGeo, matObsidian));
            placeOnPlinth(bBase, plinth, { xRatio: rx, zRatio: rz, margin: 0.14 * S, embed: 0.03 * S });
            pyramidGroup.add(bBase);
            const bBowl = makeMesh(`temple_corner_brazier_bowl_${bIdx}`, brazierBowlGeo, matGold);
            bBowl.position.set(bBase.position.x, bBase.position.y + 0.38 * S, bBase.position.z);
            pyramidGroup.add(bBowl);
            const bFlame = makeMesh(`temple_corner_brazier_flame_${bIdx}`, flameGeo, matGlow, false);
            bFlame.position.set(bBase.position.x, bBase.position.y + 0.62 * S, bBase.position.z);
            pyramidGroup.add(bFlame);
        }

        const summitBowlGeo = makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.04 * S, 1, 2.45, 1.14);
        const summitFlameGeo = new THREE.ConeGeometry(0.11 * S, 0.28 * S, 6);
        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.shrineW * 0.5 + 0.28 * S);
            const sz = L.shrineD * 0.34;
            const sBowl = makeMesh(`temple_summit_brazier_${sgn > 0 ? 'l' : 'r'}`, summitBowlGeo, matGold);
            sBowl.position.set(sx, L.summitY + 0.15 * S, sz);
            pyramidGroup.add(sBowl);
            const sFlame = makeMesh(`temple_summit_flame_${sgn > 0 ? 'l' : 'r'}`, summitFlameGeo, matGlow, false);
            sFlame.position.set(sx, L.summitY + 0.42 * S, sz);
            pyramidGroup.add(sFlame);
        }
        brazierBaseGeo.dispose(); brazierBowlGeo.dispose(); flameGeo.dispose();
        summitBowlGeo.dispose(); summitFlameGeo.dispose();
    }

    addSocket('front_entry', pyramidGroup, [0, L.plinthH, L.zStairBot + 0.32 * S], [0, 0, 0], {
        accepts: ['character_foot_ik', 'prop_small']
    });
    addSocket('roof_mount', pyramidGroup, [0, combBaseY + L.combH + 0.32 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('altar_slot', pyramidGroup, [0, shrineBaseY + 0.40 * S, shrineDoor.position.z + 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, ...tierMeshes], { name: 'col_temple_pyramid', type: 'box', parentNode: pyramidGroup, layer: 'architecture' });
    addAutoCollider([shrineWalls, roofComb], { name: 'col_temple_sanctuary', type: 'box', parentNode: pyramidGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}