// Asset: painted_mongol_war_yurt | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Painted Mongol War Yurt (Ger) with flared felt dome, toono skylight, recessed painted war door, and optional tugh standard & brazier.

export const meta = {
    id: 'painted_mongol_war_yurt',
    name: 'Painted Mongol War Yurt',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'yurt', 'mongol', 'war_camp', 'steppe', 'painted', 'vinyl_chibi'],
    region: ['central_asia', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_khan', options: ['crimson_khan', 'azure_steppe', 'ochre_horde'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        yurtRadius: { type: 'number', group: 'proportion', default: 2.5, min: 2.1, max: 2.9, step: 0.2 },
        hasWarStandards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Khan Ger', values: { colorway: 'crimson_khan', accentColor: '', yurtRadius: 2.5, hasWarStandards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Camp Yurt', values: { colorway: 'ochre_horde', accentColor: '', yurtRadius: 2.1, hasWarStandards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Horde Pavilion', values: { colorway: 'crimson_khan', accentColor: '', yurtRadius: 2.9, hasWarStandards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth Lit Steppe Ger', values: { colorway: 'azure_steppe', accentColor: '#FF9E2C', yurtRadius: 2.7, hasWarStandards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Unarmed Ger', values: { colorway: 'azure_steppe', accentColor: '#FF9E2C', yurtRadius: 2.7, hasWarStandards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mongol_war_banner_rack', 'steppe_war_drum_stand', 'nomad_supply_ox_cart', 'khan_armored_warhorse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_khan', 'azure_steppe', 'ochre_horde'], 'crimson_khan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const yurtRadius = clamp(options.yurtRadius, 2.1, 2.9, 2.5);
    const hasWarStandards = options.hasWarStandards !== undefined ? Boolean(options.hasWarStandards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, yurtRadius, hasWarStandards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_khan: { felt: '#EFE6D5', paint: '#B82E38', trim: '#D69E36', wood: '#7D3B26', leather: '#523422', roofBand: '#8F242D', glow: '#FF9E2C' },
        azure_steppe: { felt: '#EDF0F2', paint: '#265B9E', trim: '#E0AE42', wood: '#6B4226', leather: '#463327', roofBand: '#1D4378', glow: '#FFAD3B' },
        ochre_horde: { felt: '#EAE0C8', paint: '#C46E2B', trim: '#D9A741', wood: '#663E22', leather: '#4D3220', roofBand: '#994E1E', glow: '#FF9626' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_khan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rYurt: yurtRadius * S,
        rPlinth: (yurtRadius + 0.92) * S,
        plinthH: 0.24 * S,
        wallH: 1.72 * S,
        roofH: 1.48 * S,
        rCrown: yurtRadius * 0.27 * S,
        crownH: 0.34 * S,
        doorW: 1.18 * S,
        doorH: 1.56 * S,
        doorD: 0.32 * S,
        hasWarStandards: hasWarStandards ? 1 : 0
    });

    const matFelt = makeMat('mat_yurt_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matPaint = makeMat('mat_yurt_paint', 'cloth_accent', {
        color: pal.paint, roughness: 0.48, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matRoofBand = makeMat('mat_yurt_roof_band', 'cloth_accent', {
        color: pal.roofBand, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_yurt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matLeather = makeMat('mat_yurt_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matEarth = makeMat('mat_yurt_earth', 'stone_mineral', {
        color: '#807664', roughness: 0.90, metalness: 0.02
    });
    const matStone = makeMat('mat_yurt_stone', 'stone_mineral', {
        color: '#737B85', roughness: 0.86, metalness: 0.03
    });
    const matGrass = makeMat('mat_yurt_grass', 'primary_surface', {
        color: '#6C9442', roughness: 0.84, metalness: 0.02
    });
    const matBrass = makeMat('mat_yurt_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_yurt_iron', 'metal_hardware', {
        color: '#3A4048', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_yurt_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_khan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_yurt_felt) matByName.mat_yurt_felt.color.set(p.felt);
        if (matByName.mat_yurt_paint) matByName.mat_yurt_paint.color.set(p.paint);
        if (matByName.mat_yurt_roof_band) matByName.mat_yurt_roof_band.color.set(p.roofBand);
        if (matByName.mat_yurt_wood) matByName.mat_yurt_wood.color.set(p.wood);
        if (matByName.mat_yurt_leather) matByName.mat_yurt_leather.color.set(p.leather);
        if (matByName.mat_yurt_brass) matByName.mat_yurt_brass.color.set(p.trim);
        if (matByName.mat_yurt_hearth_glow) {
            matByName.mat_yurt_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_yurt_hearth_glow, g, 0.18);
            setNightEmissive(matByName.mat_yurt_hearth_glow, g, 1.45);
        }
    });

    const rSeg = lodSeg(24, 16);
    const wallBaseY = L.plinthH - 0.02 * S;
    const eaveY = wallBaseY + L.wallH;
    const roofTopY = eaveY + L.roofH;

    // 1. Stepped Steppe Earth Plinth & Inner Stone Ring
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.99, L.plinthH * 0.45],
        [L.rPlinth * 0.96, L.plinthH * 0.88], [L.rPlinth * 0.93, L.plinthH], [0, L.plinthH]
    ], rSeg);
    const plinth = markNamedPart(makeMesh('yurt_steppe_plinth', plinthGeo, matEarth));
    animGroup.add(plinth);

    const stoneRingGeo = makeLatheProfile([
        [0, 0], [L.rYurt + 0.22 * S, 0], [L.rYurt + 0.20 * S, 0.06 * S],
        [L.rYurt + 0.14 * S, 0.09 * S], [0, 0.09 * S]
    ], rSeg);
    const stoneRing = makeMesh('yurt_stone_pad', stoneRingGeo, matStone);
    stoneRing.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(stoneRing);

    // Flagstone entrance path inside plinth
    for (const [fi, fx, fz, fw, fd, fyRot] of [
        [1, 0, L.rYurt + 0.36 * S, 1.12 * S, 0.34 * S, 0.02],
        [2, 0.10 * S, L.rYurt + 0.66 * S, 0.86 * S, 0.28 * S, -0.05]
    ]) {
        const flag = makeMesh(`yurt_flagstone_${fi}`, makeRoundedBox(fw, 0.07 * S, fd, 0.02 * S, 1, 2.4), matStone);
        flag.position.set(fx, L.plinthH + 0.02 * S, fz);
        flag.rotation.y = fyRot;
        animGroup.add(flag);
    }

    // 2. Main Felt Drum Wall (Watertight Tapered Profile) & Mudguard Skirt
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rYurt * 1.015, 0],
        [L.rYurt * 1.005, L.wallH * 0.25],
        [L.rYurt * 0.975, L.wallH * 0.72],
        [L.rYurt * 0.945, L.wallH],
        [0, L.wallH]
    ], rSeg);
    const drumMesh = markNamedPart(makeMesh('yurt_felt_drum', drumGeo, matFelt));
    drumMesh.position.set(0, wallBaseY, 0);
    animGroup.add(drumMesh);

    const skirtH = 0.36 * S;
    const skirtGeo = makeLatheProfile([
        [0, 0],
        [L.rYurt * 1.032, 0],
        [L.rYurt * 1.028, skirtH * 0.85],
        [L.rYurt * 1.012, skirtH],
        [0, skirtH]
    ], rSeg);
    const skirtMesh = makeMesh('yurt_mudguard_skirt', skirtGeo, matLeather);
    skirtMesh.position.set(0, wallBaseY + 0.008 * S, 0);
    animGroup.add(skirtMesh);

    // Painted Crimson/Gold Upper Wall Frieze Band
    const friezeY0 = wallBaseY + L.wallH * 0.70;
    const friezeH = L.wallH * 0.22;
    const friezeGeo = makeLatheProfile([
        [0, 0], [L.rYurt * 0.992, 0], [L.rYurt * 0.986, friezeH * 0.5],
        [L.rYurt * 0.972, friezeH], [0, friezeH]
    ], rSeg);
    const friezeMesh = markNamedPart(makeMesh('yurt_painted_frieze', friezeGeo, matPaint));
    friezeMesh.position.set(0, friezeY0, 0);
    animGroup.add(friezeMesh);

    // Twin Yak-Hair Tension Rope Bands
    const ropeSeg = lodSeg(24, 16);
    for (const [ri, yFrac, rMul] of [[1, 0.36, 1.018], [2, 0.70, 0.998]]) {
        const pts = [];
        const rBand = L.rYurt * rMul;
        const yBand = wallBaseY + L.wallH * yFrac;
        for (let k = 0; k < ropeSeg; k++) {
            const a = (k / ropeSeg) * Math.PI * 2;
            pts.push([Math.sin(a) * rBand, yBand, Math.cos(a) * rBand]);
        }
        const rope = makeMesh(`yurt_tension_rope_${ri}`, makeTaperedTube(pts, 0.036 * S, ropeSeg, 6, { closed: true }), matLeather);
        animGroup.add(rope);
    }

    // 10 Chunky Painted Wood Khana Pilasters around perimeter (skipping front doorway arc)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.wallH * 0.96, 0.10 * S, 0.022 * S, 1, 2.5));
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        if (Math.cos(ang) > 0.84) continue; // Keep clear of front door
        const px = Math.sin(ang) * (L.rYurt * 0.995);
        const pz = Math.cos(ang) * (L.rYurt * 0.995);
        const pil = makeMesh(`yurt_khana_post_${i}`, pilasterGeo, matWood);
        pil.position.set(px, wallBaseY + L.wallH * 0.49, pz);
        pil.rotation.set(0, ang, 0);
        pil.rotateX(-0.04);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    // 3. Flared Conical Felt Roof, Painted Eave Valence & Radial Roof Ribs
    const roofR0 = L.rYurt * 1.07;
    const roofGeo = makeLatheProfile([
        [0, 0],
        [roofR0, 0],
        [roofR0 * 1.01, 0.09 * S],
        [L.rYurt * 0.86, L.roofH * 0.34],
        [L.rYurt * 0.56, L.roofH * 0.72],
        [L.rCrown * 1.12, L.roofH],
        [0, L.roofH]
    ], rSeg);
    const roofMesh = markNamedPart(makeMesh('yurt_conical_roof', roofGeo, matFelt));
    roofMesh.position.set(0, eaveY - 0.04 * S, 0);
    animGroup.add(roofMesh);

    // Painted Roof Eave Trim Band
    const eaveTrimGeo = makeLatheProfile([
        [0, 0], [roofR0 * 1.022, 0], [roofR0 * 1.024, 0.14 * S],
        [roofR0 * 0.985, 0.18 * S], [0, 0.18 * S]
    ], rSeg);
    const eaveTrim = makeMesh('yurt_eave_valence', eaveTrimGeo, matRoofBand);
    eaveTrim.position.set(0, eaveY - 0.045 * S, 0);
    animGroup.add(eaveTrim);

    // Painted Upper Roof Collar Ring
    const upperCollarGeo = makeLatheProfile([
        [0, 0], [L.rYurt * 0.58, 0], [L.rYurt * 0.44, 0.22 * S],
        [L.rCrown * 1.16, 0.32 * S], [0, 0.32 * S]
    ], rSeg);
    const upperCollar = makeMesh('yurt_roof_collar', upperCollarGeo, matPaint);
    upperCollar.position.set(0, roofTopY - 0.34 * S, 0);
    animGroup.add(upperCollar);

    // 8 Sculpted Radial Painted Roof Straps (Top-Down & Back-3/4 Detail)
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const sa = Math.sin(a), ca = Math.cos(a);
        const ribPts = [
            [sa * roofR0 * 0.99, eaveY + 0.06 * S, ca * roofR0 * 0.99],
            [sa * L.rYurt * 0.85, eaveY + L.roofH * 0.34, ca * L.rYurt * 0.85],
            [sa * L.rYurt * 0.56, eaveY + L.roofH * 0.72, ca * L.rYurt * 0.56],
            [sa * L.rCrown * 1.05, roofTopY - 0.02 * S, ca * L.rCrown * 1.05]
        ];
        const rib = makeMesh(`yurt_roof_rib_${i}`, makeTaperedTube(ribPts, [0.055 * S, 0.048 * S, 0.042 * S, 0.036 * S], 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matBrass);
        animGroup.add(rib);
    }

    // 4. Crown Skylight Wheel (Toono), Hearth Glow & Asymmetric Rolled Smoke-Flap (Orkh)
    const crownDrumGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 1.12, 0], [L.rCrown * 1.16, L.crownH * 0.65],
        [L.rCrown * 1.06, L.crownH], [0, L.crownH]
    ], rSeg);
    const crownDrum = markNamedPart(makeMesh('yurt_toono_crown', crownDrumGeo, matWood));
    crownDrum.position.set(0, roofTopY - 0.06 * S, 0);
    animGroup.add(crownDrum);

    const crownGlowGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 0.86, 0], [L.rCrown * 0.84, 0.08 * S], [0, 0.08 * S]
    ], rSeg);
    const crownGlow = makeMesh('yurt_toono_hearth_glow', crownGlowGeo, matGlow, false);
    crownGlow.position.set(0, roofTopY + L.crownH - 0.11 * S, 0);
    animGroup.add(crownGlow);

    // Crossed Toono Lattice Struts (Offset in Y to eliminate coplanar overlap)
    makeStrutBetween('toono_bar_x', [-L.rCrown * 0.96, roofTopY + L.crownH - 0.02 * S, 0], [L.rCrown * 0.96, roofTopY + L.crownH - 0.02 * S, 0], 0.042 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('toono_bar_z', [0, roofTopY + L.crownH + 0.016 * S, -L.rCrown * 0.96], [0, roofTopY + L.crownH + 0.016 * S, L.rCrown * 0.96], 0.042 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Crown Finial Knob
    const finialGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.13 * S, 0.10 * S], [0.06 * S, 0.22 * S], [0.09 * S, 0.30 * S], [0, 0.42 * S]
    ], 12);
    const crownFinial = makeMesh('yurt_crown_finial', finialGeo, matBrass);
    crownFinial.position.set(0, roofTopY + L.crownH + 0.02 * S, 0);
    animGroup.add(crownFinial);

    // Hero Asymmetry #1: Rolled-back Felt Smoke-Flap (Orkh) draped on rear-left roof (-X, -Z)
    const flapAng = Math.PI * 1.22;
    const flapDist = L.rCrown * 1.28;
    const smokeFlap = markNamedPart(makeMesh('yurt_smoke_flap_roll', makeRoundedBox(0.92 * S, 0.22 * S, 0.36 * S, 0.09 * S, 2, 2.3), matRoofBand));
    smokeFlap.position.set(Math.sin(flapAng) * flapDist, roofTopY - 0.12 * S, Math.cos(flapAng) * flapDist);
    smokeFlap.rotation.set(0, flapAng, 0);
    smokeFlap.rotateX(0.42);
    animGroup.add(smokeFlap);

    // Guy-rope stake inside plinth anchoring smoke-flap
    const stakeDist = L.rYurt + 0.56 * S;
    const stakeX = Math.sin(flapAng) * stakeDist;
    const stakeZ = Math.cos(flapAng) * stakeDist;
    const stake = makeMesh('yurt_guy_stake', makeRoundedBox(0.08 * S, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.4), matWood);
    stake.position.set(stakeX, L.plinthH + 0.10 * S, stakeZ);
    stake.rotation.set(0, flapAng, 0);
    stake.rotateX(-0.22);
    animGroup.add(stake);
    makeStrutBetween('yurt_smoke_guy_rope', [Math.sin(flapAng) * flapDist, roofTopY - 0.14 * S, Math.cos(flapAng) * flapDist], [stakeX, L.plinthH + 0.20 * S, stakeZ], 0.015 * S, matLeather, { parent: animGroup, embed: 0.02 * S });

    // 5. Painted Wooden War Doorway (+Z Front Entry) with Recessed Alcove & Lanterns
    const doorZ = L.rYurt + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('yurt_painted_door_frame', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.12 * S, 0.20 * S, 0.022 * S), matWood));
    doorFrame.position.set(0, wallBaseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    // Double-leaf painted door panels inset cleanly inside frame
    const leafW = (L.doorW - 0.28 * S) * 0.48;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, L.doorH - 0.24 * S, 0.08 * S, 0.016 * S, 2, 2.5));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const leaf = makeMesh(`yurt_door_leaf_${side}`, leafGeo, matPaint);
        leaf.position.set(sx * (leafW * 0.5 + 0.012 * S), wallBaseY + L.doorH * 0.5, doorZ + 0.02 * S);
        animGroup.add(leaf);

        // Brass ring knocker & studs
        const boss = makeMesh(`door_knocker_${side}`, makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.03 * S], [0, 0.04 * S]], 10), matBrass);
        boss.rotation.x = Math.PI * 0.5;
        boss.position.set(sx * 0.14 * S, wallBaseY + L.doorH * 0.48, doorZ + 0.06 * S);
        animGroup.add(boss);
    }
    leafGeo.dispose();

    // Stepped Painted Lintel Cornice & Threshold Step
    const lintel = makeMesh('yurt_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.20 * S, L.doorD + 0.14 * S, 0.035 * S, 2, 2.4)), matRoofBand);
    lintel.position.set(0, wallBaseY + L.doorH + 0.08 * S, doorZ + 0.04 * S);
    animGroup.add(lintel);

    const doorStep = makeMesh('yurt_door_step', makeRoundedBox(L.doorW + 0.22 * S, 0.12 * S, 0.42 * S, 0.025 * S, 2, 2.4), matWood);
    doorStep.position.set(0, L.plinthH + 0.05 * S, doorZ + 0.22 * S);
    animGroup.add(doorStep);

    // Flanking Doorway Brass Lanterns
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.08 * S], [0, 0.12 * S]], 10);
    const lanternCoreGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.082 * S, 0.09 * S], [0.072 * S, 0.18 * S], [0, 0.18 * S]], 10);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const lx = sx * (L.doorW * 0.5 + 0.18 * S);
        const ly = wallBaseY + L.doorH - 0.14 * S;
        const lz = doorZ + 0.18 * S;
        makeStrutBetween(`lantern_arm_${side}`, [sx * (L.doorW * 0.46), ly + 0.16 * S, doorZ + 0.02 * S], [lx, ly + 0.16 * S, lz], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`lantern_chain_${side}`, [lx, ly + 0.16 * S, lz], [lx, ly + 0.02 * S, lz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const cap = makeMesh(`lantern_cap_${side}`, lanternCapGeo, matBrass);
        cap.position.set(lx, ly - 0.04 * S, lz);
        const core = makeMesh(`lantern_glow_${side}`, lanternCoreGeo, matGlow, false);
        core.position.set(lx, ly - 0.22 * S, lz);
        animGroup.add(cap, core);
    }
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();

    // 6. Painted Mongol Motifs & Door Emblem (512px Procedural Canvas Decals)
    const ulziiMat = makeCanvasDecal('mat_yurt_ulzii_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.paint, primaryColor: pal.trim, accentColor: '#FFF4D4' });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
        ctx2d.strokeRect(w * 0.28, h * 0.28, w * 0.44, h * 0.44);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    mountSurfaceDecal('yurt_lintel_emblem', lintel, ulziiMat, [0.42 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Side & Rear Painted Medallion Plaques mounted cleanly around the drum (Back-3/4 Polish)
    const plaqueGeo = makeRoundedBox(0.68 * S, 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const [pi, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const px = Math.sin(ang) * (L.rYurt * 0.995);
        const pz = Math.cos(ang) * (L.rYurt * 0.995);
        const plaque = makeMesh(`yurt_motif_plaque_${pi}`, plaqueGeo, matWood);
        plaque.position.set(px, wallBaseY + L.wallH * 0.54, pz);
        plaque.rotation.y = ang;
        animGroup.add(plaque);
        mountSurfaceDecal(`yurt_motif_decal_${pi}`, plaque, ulziiMat, [0.56 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: plaque });
    }
    plaqueGeo.dispose();

    // 7. Rear Steppe Supply Bundle & Grass Tufts (Back-3/4 Storytelling, Strictly Inside Plinth)
    const rearAng = Math.PI * 0.84;
    const rearR = L.rYurt + 0.28 * S;
    const kegGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.26 * S, 0.28 * S], [0.22 * S, 0.56 * S], [0, 0.56 * S]], 12);
    const keg = makeMesh('yurt_rear_supply_keg', kegGeo, matWood);
    keg.position.set(Math.sin(rearAng) * rearR, L.plinthH - 0.01 * S, Math.cos(rearAng) * rearR);
    animGroup.add(keg);
    kegGeo.dispose();

    const peltRoll = makeMesh('yurt_rear_felt_roll', makeRoundedBox(0.76 * S, 0.26 * S, 0.26 * S, 0.11 * S, 2, 2.3), matLeather);
    peltRoll.position.set(Math.sin(Math.PI * 1.12) * rearR, L.plinthH + 0.12 * S, Math.cos(Math.PI * 1.12) * rearR);
    peltRoll.rotation.y = Math.PI * 0.14;
    animGroup.add(peltRoll);

    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1 });
    for (const [ti, tang, tr] of [
        [1, 0.48, L.rYurt + 0.56 * S],
        [2, -0.52, L.rYurt + 0.54 * S],
        [3, 2.55, L.rYurt + 0.50 * S]
    ]) {
        const tuft = makeMesh(`yurt_steppe_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(Math.sin(tang) * tr, L.plinthH + 0.12 * S, Math.cos(tang) * tr);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 8. Structure Knob: War Standards (Skinned Tugh Banner, Iron Brazier, Painted War Shields)
    if (hasWarStandards) {
        // 8A. Hero Asymmetry #2: Tall Mongol Tugh War Standard (+X, +Z Front-Left inside plinth)
        const poleAng = 0.44;
        const poleDist = L.rYurt + 0.46 * S;
        const poleX = Math.sin(poleAng) * poleDist;
        const poleZ = Math.cos(poleAng) * poleDist;
        const poleH = (L.wallH + L.roofH + 0.65 * S);

        const poleSocket = makeMesh('tugh_stone_socket', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.16 * S, 0.22 * S], [0, 0.22 * S]], 10), matStone);
        poleSocket.position.set(poleX, L.plinthH - 0.01 * S, poleZ);
        animGroup.add(poleSocket);

        const poleMesh = markNamedPart(makeMesh('tugh_standard_pole', makeTaperedTube([[poleX, L.plinthH + 0.08 * S, poleZ], [poleX, L.plinthH + poleH, poleZ]], [0.055 * S, 0.036 * S], 8, 8), matWood));
        animGroup.add(poleMesh);

        // Horsehair Tugh Bell Collar
        const bellGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.14 * S, 0.34 * S], [0.06 * S, 0.42 * S], [0, 0.42 * S]], 12);
        const tughBell = makeMesh('tugh_horsehair_collar', bellGeo, matLeather);
        tughBell.position.set(poleX, L.plinthH + poleH - 0.48 * S, poleZ);
        animGroup.add(tughBell);
        bellGeo.dispose();

        // Brass Trident Spearhead Finial
        const spearPts = [[-0.04 * S, 0], [-0.14 * S, 0.18 * S], [-0.08 * S, 0.30 * S], [-0.04 * S, 0.16 * S], [0, 0.44 * S], [0.04 * S, 0.16 * S], [0.08 * S, 0.30 * S], [0.14 * S, 0.18 * S], [0.04 * S, 0]];
        const spear = makeMesh('tugh_trident_finial', makeBeveledExtrude(spearPts, 0.035 * S, 0.008 * S), matBrass);
        spear.position.set(poleX, L.plinthH + poleH - 0.04 * S, poleZ);
        animGroup.add(spear);

        // Skinned Fluttering War Pennant (attached to pole)
        const bannerW = 0.88 * S;
        const bannerH = 0.56 * S;
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.022 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.04 * S, pleatCount: 2, centered: false
        });
        bannerGeo.translate(0, -bannerH * 0.5, 0);
        const flagRig = bindAutoSkinByAxis('flag_tugh_pennant', bannerGeo, matPaint, {
            boneCount: 3, bonePrefix: 'flag_tugh_', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(poleX + 0.03 * S, L.plinthH + poleH - 0.78 * S, poleZ);
        flagRig.mesh.receiveShadow = false;

        // 8B. Iron Steppe War Brazier (-X, +Z Front-Right inside plinth)
        const brazAng = -0.46;
        const brazDist = L.rYurt + 0.44 * S;
        const bx = Math.sin(brazAng) * brazDist;
        const bz = Math.cos(brazAng) * brazDist;
        const bowlY = L.plinthH + 0.52 * S;
        for (let k = 0; k < 3; k++) {
            const la = (k / 3) * Math.PI * 2 + 0.3;
            makeStrutBetween(`brazier_leg_${k}`, [bx + Math.sin(la) * 0.24 * S, L.plinthH - 0.01 * S, bz + Math.cos(la) * 0.24 * S], [bx + Math.sin(la) * 0.14 * S, bowlY + 0.04 * S, bz + Math.cos(la) * 0.14 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const bowlGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.28 * S, 0.14 * S], [0.30 * S, 0.24 * S], [0.24 * S, 0.24 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 14);
        const brazierBowl = markNamedPart(makeMesh('war_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(bx, bowlY, bz);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        const emberCoal = makeMesh('war_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matGlow, false);
        emberCoal.position.set(bx, bowlY + 0.20 * S, bz);
        animGroup.add(emberCoal);

        // 8C. Flanking Painted Round Mongol War Shields with Circular Decals
        const rShield = 0.34 * S;
        const shieldMat = makeCanvasDecal('mat_yurt_shield_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.paint, primaryColor: pal.trim, accentColor: '#FFF4D4' });
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = w * 0.05;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

        const shieldGeo = makeLatheProfile([[0, 0], [rShield, 0], [rShield, 0.045 * S], [rShield * 0.85, 0.08 * S], [0, 0.11 * S]], 18);
        const bossGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.08 * S, 0.05 * S], [0, 0.075 * S]], 12);
        for (const [side, sang] of [['l', 0.29], ['r', -0.29]]) {
            const sr = L.rYurt * 1.02;
            const sh = makeMesh(`yurt_war_shield_${side}`, shieldGeo, matWood);
            sh.position.set(Math.sin(sang) * sr, wallBaseY + L.wallH * 0.56, Math.cos(sang) * sr);
            sh.rotation.set(0, sang, 0);
            sh.rotateX(Math.PI * 0.5);
            animGroup.add(sh);

            const boss = makeMesh(`yurt_shield_boss_${side}`, bossGeo, matBrass);
            boss.position.set(0, 0.095 * S, 0);
            sh.add(boss);

            mountSurfaceDecal(`yurt_shield_crest_${side}`, sh, shieldMat, [rShield * 1.72, rShield * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: sh
            });
        }
        shieldGeo.dispose();
        bossGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rYurt + 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + L.crownH + 0.44 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.rYurt * 0.96, wallBaseY + L.wallH * 0.62, 0], [0, Math.PI * 0.5, 0], { accepts: ['shield', 'weapon_melee'] });

    addAutoCollider([plinth, drumMesh, doorFrame], { name: 'col_yurt_base_drum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_yurt_roof_dome',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, eaveY + L.roofH * 0.48, 0],
        radius: L.rYurt * 0.88,
        height: L.roofH + L.crownH,
        axis: 'y',
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}