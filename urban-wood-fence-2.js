// Asset: urban_wood_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular urban timber privacy fence with concrete curb, steel shoes, top trim variants & solar sconces.

export const meta = {
    id: 'urban_wood_fence',
    name: 'Urban Wood Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['urban', 'city', 'wood', 'fence', 'modular', 'boundary', 'courtyard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_slate', options: ['cedar_slate', 'charred_shou_sugi', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        slatCount: { type: 'number', group: 'structure', default: 10, min: 7, max: 13, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cap_rail', options: ['cap_rail', 'lattice_trellis', 'security_bar'] },
        hasSolarLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Urban Cedar Privacy',
            values: { colorway: 'cedar_slate', accentColor: '', fenceHeight: 1.8, slatCount: 10, topTrimStyle: 'cap_rail', hasSolarLamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Minimal Fence',
            values: { colorway: 'weathered_pine', accentColor: '', fenceHeight: 1.4, slatCount: 7, topTrimStyle: 'cap_rail', hasSolarLamp: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Trellis Courtyard',
            values: { colorway: 'cedar_slate', accentColor: '', fenceHeight: 2.2, slatCount: 13, topTrimStyle: 'lattice_trellis', hasSolarLamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Solar Path',
            values: { colorway: 'charred_shou_sugi', accentColor: '#FF9E2C', fenceHeight: 1.8, slatCount: 11, topTrimStyle: 'cap_rail', hasSolarLamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Alley Security Fence',
            values: { colorway: 'charred_shou_sugi', accentColor: '#00E5FF', fenceHeight: 2.0, slatCount: 9, topTrimStyle: 'security_bar', hasSolarLamp: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_wood_fence_gate', 'urban_wood_fence_corner', 'urban_concrete_planter', 'street_solar_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_slate', 'charred_shou_sugi', 'weathered_pine'], 'cedar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.4, 2.2, 1.8);
    const slatCount = clampInt(options.slatCount, 7, 13, 10);
    const topTrimStyle = pick(options.topTrimStyle, ['cap_rail', 'lattice_trellis', 'security_bar'], 'cap_rail');
    const hasSolarLamp = options.hasSolarLamp !== undefined ? Boolean(options.hasSolarLamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, slatCount, topTrimStyle, hasSolarLamp, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_slate: {
            woodMain: '#9C6B3F',
            woodAlt: '#855832',
            woodDark: '#634022',
            concrete: '#7A828E',
            concreteTrim: '#636B76',
            metal: '#3A414A',
            brass: '#D4A24C',
            lamp: '#FF9E2C'
        },
        charred_shou_sugi: {
            woodMain: '#474341',
            woodAlt: '#3B3735',
            woodDark: '#2C2928',
            concrete: '#6D747E',
            concreteTrim: '#545B65',
            metal: '#2D333B',
            brass: '#C99B4E',
            lamp: '#FF9E2C'
        },
        weathered_pine: {
            woodMain: '#A89476',
            woodAlt: '#948166',
            woodDark: '#6E5E48',
            concrete: '#8A9099',
            concreteTrim: '#6F7680',
            metal: '#48515C',
            brass: '#B8C4D0',
            lamp: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_slate;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const topBayH = topTrimStyle === 'lattice_trellis' ? 0.32 : (topTrimStyle === 'security_bar' ? 0.24 : 0.0);
    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.22,
        plinthD: 0.24,
        copingH: 0.036,
        postW: 0.11,
        postD: 0.12,
        postX: 0.91,
        railH: 0.072,
        railD: 0.042,
        railZ: -0.022,
        slatD: 0.026,
        slatZ: 0.004,
        slatSpanW: 1.69,
        topBayH,
        slatBotY: 0.245,
        slatTopY: fenceHeight - (topTrimStyle === 'cap_rail' ? 0.048 : topBayH + 0.042),
        capH: 0.056,
        capD: 0.148,
        rBar: 0.014,
        rBolt: 0.011
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.fenceH], weathering: 'subtle'
    });
    const matConcreteTrim = makeMat('mat_fence_coping', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.fenceH]
    });
    const matWoodMain = makeMat('mat_fence_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.02, aoYRange: [0, L.fenceH], weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_fence_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.fenceH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, aoYRange: [0, L.fenceH]
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8ECF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matLamp = makeMat('mat_fence_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 42', w * 0.5, h * 0.42, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR B', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.24, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_slate;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_coping) matByName.mat_fence_coping.color.set(p.concreteTrim);
        if (matByName.mat_fence_wood_main) matByName.mat_fence_wood_main.color.set(p.woodMain);
        if (matByName.mat_fence_wood_alt) matByName.mat_fence_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_lamp) {
            matByName.mat_fence_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_fence_lamp, lHex, 0.25);
            setNightEmissive(matByName.mat_fence_lamp, lHex, 1.65);
        }
    });

    // 1. Concrete curb plinth (exact 2.000m flush X mating) + stepped coping strip
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const plinth = markNamedPart(makeMesh('fence_concrete_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.copingH, L.plinthD + 0.024, 0.010, { segments: 2, smoothness: smooth }));
    const coping = markNamedPart(makeMesh('fence_plinth_coping', copingGeo, matConcreteTrim));
    coping.position.set(0, L.plinthH + L.copingH * 0.5 - 0.008, 0);
    animGroup.add(coping);
    copingGeo.dispose();

    const drainGeo = makeRoundedBox(0.11, 0.036, 0.022, 0.006, 1, 2.5);
    for (const [di, dx] of [[-0.48, -0.48], [0.48, 0.48]].entries()) {
        const drain = makeMesh(`plinth_weep_slot_${di + 1}`, drainGeo, matMetal);
        drain.position.set(dx[0], 0.075, L.plinthD * 0.5 + 0.004);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Main vertical timber posts + galvanized steel U-shoes + bolts
    const postBotY = L.plinthH + L.copingH - 0.022;
    const postTopY = topTrimStyle === 'cap_rail' ? L.fenceH - L.capH + 0.012 : L.fenceH - 0.032;
    const postH = postTopY - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, { segments: 2, smoothness: smooth }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.13, L.postD + 0.018, 0.010, 2, 2.6));
    const shoeBaseGeo = makeRoundedBox(L.postW + 0.044, 0.022, L.postD + 0.044, 0.006, 1, 2.6);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const shoe = markNamedPart(makeMesh(`post_shoe_${tag}`, shoeGeo, matMetal));
        shoe.position.set(px, postBotY + 0.065, 0);
        animGroup.add(shoe);

        const shoeFlange = makeMesh(`post_shoe_flange_${tag}`, shoeBaseGeo, matMetal);
        shoeFlange.position.set(px, L.plinthH + L.copingH + 0.002, 0);
        animGroup.add(shoeFlange);

        for (const zSgn of [-1, 1]) {
            const bolt = makeMesh(`post_shoe_bolt_${tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(px, postBotY + 0.072, zSgn * (L.postD * 0.5 + 0.011));
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    shoeBaseGeo.dispose();
    boltGeo.dispose();

    // 3. Horizontal structural back rails (exact 2.000m flush X mating) + steel brackets
    const railBotY = L.slatBotY + 0.18;
    const railTopY = L.slatTopY - 0.16;
    const railMidY = (railBotY + railTopY) * 0.5;
    const railYs = L.fenceH >= 1.8 ? [railBotY, railMidY, railTopY] : [railBotY, railTopY];
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const bracketGeo = makeRoundedBox(0.056, L.railH + 0.018, L.railD + 0.016, 0.006, 1, 2.6);

    for (let ri = 0; ri < railYs.length; ri++) {
        const ry = railYs[ri];
        const rail = markNamedPart(makeMesh(`fence_rail_${ri + 1}`, railGeo, matWoodDark));
        rail.position.set(0, ry, L.railZ);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const br = makeMesh(`rail_bracket_${ri + 1}_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
            br.position.set(sgn * (L.postX - L.postW * 0.5 - 0.022), ry, L.railZ);
            animGroup.add(br);
        }
    }
    railGeo.dispose();
    bracketGeo.dispose();

    // Diagonal anti-sag carpentry brace on back face (-Z)
    const backBrace = markNamedPart(makeStrutBetween(
        'fence_back_brace',
        [-L.postX + 0.05, railBotY, L.railZ - 0.014],
        [L.postX - 0.05, railTopY, L.railZ - 0.014],
        0.022,
        matWoodDark,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
    ));
    void backBrace;

    // 4. Vertical timber privacy slats with subtle artisan variation + front nail studs
    const slatPitch = L.slatSpanW / slatCount;
    const slatW = slatPitch - 0.010;
    const slatH = L.slatTopY - L.slatBotY;
    const studGeo = makeRoundedBox(0.014, 0.014, 0.012, 0.004, 1, 2.4);

    for (let i = 0; i < slatCount; i++) {
        const sx = -L.slatSpanW * 0.5 + (i + 0.5) * slatPitch;
        const hJitter = (rand() - 0.5) * 0.014;
        const tiltZ = (rand() - 0.5) * 0.022;
        const zJitter = (rand() - 0.5) * 0.004;
        const curH = slatH + hJitter;
        const slatGeo = makeRoundedBox(slatW, curH, L.slatD, 0.007, { segments: 1, smoothness: smooth });
        const slatMat = i % 3 === 1 ? matWoodAlt : matWoodMain;
        const slat = makeMesh(`fence_slat_${i + 1}`, slatGeo, slatMat);
        slat.position.set(sx, L.slatBotY + curH * 0.5, L.slatZ + zJitter);
        slat.rotation.z = tiltZ;
        animGroup.add(slat);
        slatGeo.dispose();

        if (i % 2 === 0) {
            for (const [si, sy] of [railBotY, railTopY].entries()) {
                const stud = makeMesh(`slat_stud_${i + 1}_${si + 1}`, studGeo, matMetal);
                stud.position.set(sx, sy, L.slatZ + L.slatD * 0.5 + 0.002 + zJitter);
                animGroup.add(stud);
            }
        }
    }
    studGeo.dispose();

    // 5. Top trim variants (structure knob)
    if (topTrimStyle === 'cap_rail') {
        const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.capH, L.capD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }));
        const capRail = markNamedPart(makeMesh('fence_top_cap_rail', capRailGeo, matWoodDark));
        capRail.position.set(0, L.fenceH - L.capH * 0.5, 0);
        animGroup.add(capRail);
        capRailGeo.dispose();

        const revealGeo = makeRoundedBox(L.wallW - 0.010, 0.024, L.postD - 0.016, 0.006, 1, 2.5);
        const reveal = makeMesh('fence_cap_reveal_strip', revealGeo, matMetal);
        reveal.position.set(0, L.fenceH - L.capH - 0.006, 0);
        animGroup.add(reveal);
        revealGeo.dispose();

        const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.024, L.capD + 0.014, 0.008, { segments: 2, smoothness: 2.5, taper: 0.80 }));
        for (const sgn of [-1, 1]) {
            const pCap = makeMesh(`post_cap_${sgn > 0 ? 'l' : 'r'}`, postCapGeo, matMetal);
            pCap.position.set(sgn * L.postX, L.fenceH + 0.008, 0);
            animGroup.add(pCap);
        }
        postCapGeo.dispose();
    } else if (topTrimStyle === 'lattice_trellis') {
        const midBeamY = L.slatTopY + 0.024;
        const topBeamY = L.fenceH - 0.032;
        const beamGeo = makeRoundedBox(L.wallW, 0.052, L.postD - 0.012, 0.009, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const midBeam = markNamedPart(makeMesh('trellis_mid_beam', beamGeo, matWoodDark));
        midBeam.position.set(0, midBeamY, 0);
        const topBeam = markNamedPart(makeMesh('trellis_top_beam', beamGeo, matWoodDark));
        topBeam.position.set(0, topBeamY, 0);
        animGroup.add(midBeam, topBeam);
        beamGeo.dispose();

        const bayBotY = midBeamY + 0.018;
        const bayTopY = topBeamY - 0.018;
        const bayXSpan = L.slatSpanW;
        const diagCount = 5;
        const stepX = bayXSpan / diagCount;
        for (let di = 0; di < diagCount; di++) {
            const x0 = -bayXSpan * 0.5 + di * stepX;
            const x1 = x0 + stepX;
            makeStrutBetween(`trellis_diag_a_${di + 1}`, [x0, bayBotY, 0.009], [x1, bayTopY, 0.009], 0.011, matWoodMain, { embed: 0.012, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`trellis_diag_b_${di + 1}`, [x1, bayBotY, -0.009], [x0, bayTopY, -0.009], 0.011, matWoodAlt, { embed: 0.012, radialSeg: 6, parent: animGroup });
        }

        const pyrCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.036, L.postD + 0.028, 0.009, { segments: 2, smoothness: 2.4, taper: 0.65 }));
        for (const sgn of [-1, 1]) {
            const pCap = makeMesh(`post_cap_${sgn > 0 ? 'l' : 'r'}`, pyrCapGeo, matMetal);
            pCap.position.set(sgn * L.postX, L.fenceH + 0.006, 0);
            animGroup.add(pCap);
        }
        pyrCapGeo.dispose();
    } else {
        const ledgeY = L.slatTopY + 0.022;
        const ledgeGeo = makeRoundedBox(L.wallW, 0.048, L.postD + 0.016, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const ledge = markNamedPart(makeMesh('security_ledge_rail', ledgeGeo, matWoodDark));
        ledge.position.set(0, ledgeY, 0);
        animGroup.add(ledge);
        ledgeGeo.dispose();

        const secBarGeo = makeRoundedBox(L.wallW, L.rBar * 2.0, L.rBar * 2.0, 0.008, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
        for (const [bi, by] of [L.fenceH - 0.12, L.fenceH - 0.036].entries()) {
            const bar = markNamedPart(makeMesh(`security_steel_bar_${bi + 1}`, secBarGeo, matMetal));
            bar.position.set(0, by, 0);
            animGroup.add(bar);
        }
        secBarGeo.dispose();

        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.topBayH + 0.02, 0.048, 0.007, 1, 2.6));
        for (const [si, sx] of [-0.56, 0.0, 0.56].entries()) {
            const st = makeMesh(`security_stanchion_${si + 1}`, stanchionGeo, matMetal);
            st.position.set(sx, ledgeY + L.topBayH * 0.5, 0);
            animGroup.add(st);
        }
        stanchionGeo.dispose();

        const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.030, L.postD + 0.026, 0.008, { segments: 2, smoothness: 2.5, taper: 0.72 }));
        for (const sgn of [-1, 1]) {
            const pCap = makeMesh(`post_cap_${sgn > 0 ? 'l' : 'r'}`, flatCapGeo, matMetal);
            pCap.position.set(sgn * L.postX, L.fenceH + 0.004, 0);
            animGroup.add(pCap);
        }
        flatCapGeo.dispose();
    }

    // 6. Optional urban solar LED post sconces (structure + nightMode)
    if (hasSolarLamp) {
        const lampY = Math.min(L.slatTopY - 0.14, L.fenceH - 0.28);
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.132, 0.056, 0.010, 2, 2.5));
        const hoodGeo = makeRoundedBox(0.098, 0.026, 0.072, 0.008, 1, 2.5);
        const lensGeo = makeRoundedBox(0.068, 0.074, 0.014, 0.005, 1, 2.4);
        const coreGeo = makeRoundedBox(0.052, 0.054, 0.010, 0.004, 1, 2.2);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.postX;
            const lz = L.postD * 0.5 + 0.020;

            const housing = markNamedPart(makeMesh(`solar_lamp_body_${tag}`, housingGeo, matMetal));
            housing.position.set(lx, lampY, lz);
            animGroup.add(housing);

            const hood = makeMesh(`solar_lamp_hood_${tag}`, hoodGeo, matBrass);
            hood.position.set(lx, lampY + 0.066, lz + 0.006);
            animGroup.add(hood);

            const core = makeMesh(`solar_lamp_core_${tag}`, coreGeo, matLamp, false);
            core.position.set(lx, lampY - 0.004, lz + 0.022);
            animGroup.add(core);

            const lens = makeMesh(`solar_lamp_lens_${tag}`, lensGeo, matGlass, false);
            lens.position.set(lx, lampY - 0.004, lz + 0.032);
            animGroup.add(lens);
        }
        housingGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
        coreGeo.dispose();
    }

    // 7. Asymmetric urban lot/sector metal plaque with 256px canvas decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.15, 0.016, 0.005, 1, 2.6));
    const plaque = markNamedPart(makeMesh('fence_parcel_plaque', plaqueGeo, matMetal));
    plaque.position.set(0.54, L.slatBotY + slatH * 0.68, L.slatZ + L.slatD * 0.5 + 0.006);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('fence_parcel_decal', plaque, plaqueDecalMat, [0.21, 0.13], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Standard 2m modular snap sockets & analytical collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.slatBotY + slatH * 0.58, L.slatZ + L.slatD * 0.5 + 0.006], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}