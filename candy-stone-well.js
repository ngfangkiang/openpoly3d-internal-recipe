// Asset: candy_stone_well | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Miniature vinyl-chibi wishing well with sugar-stone cobbles, frosted roof, rotary windlass & candy lantern

export const meta = {
    id: 'candy_stone_well',
    name: 'Candy Stone Well',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wishing_well', 'night_glow', 'equippable_sockets', 'rotary_crank'],
    sceneTags: ['well', 'candy', 'fairytale', 'stone', 'fantasy', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_frosting', options: ['strawberry_frosting', 'mint_choco', 'caramel_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellRadius: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.90, step: 0.06 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_wafer', options: ['gabled_wafer', 'conical_icing'] },
        hasCandyLampAndBucket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Frosting Well', values: { colorway: 'strawberry_frosting', accentColor: '', wellRadius: 0.78, roofStyle: 'gabled_wafer', hasCandyLampAndBucket: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Mint Well', values: { colorway: 'mint_choco', accentColor: '', wellRadius: 0.66, roofStyle: 'gabled_wafer', hasCandyLampAndBucket: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caramel Well', values: { colorway: 'caramel_berry', accentColor: '', wellRadius: 0.90, roofStyle: 'gabled_wafer', hasCandyLampAndBucket: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Icing Well', values: { colorway: 'strawberry_frosting', accentColor: '#FF5AA5', wellRadius: 0.78, roofStyle: 'conical_icing', hasCandyLampAndBucket: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Cupcake Spire Well', values: { colorway: 'mint_choco', accentColor: '#5EEAD4', wellRadius: 0.84, roofStyle: 'conical_icing', hasCandyLampAndBucket: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_streetlamp', 'marshmallow_stone_bridge', 'candy_cane_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_frosting', 'mint_choco', 'caramel_berry'], 'strawberry_frosting');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellRadius = clamp(options.wellRadius, 0.66, 0.90, 0.78);
    const roofStyle = pick(options.roofStyle, ['gabled_wafer', 'conical_icing'], 'gabled_wafer');
    const hasCandyLampAndBucket = options.hasCandyLampAndBucket !== undefined ? Boolean(options.hasCandyLampAndBucket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellRadius, roofStyle, hasCandyLampAndBucket, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_frosting: {
            stone: '#CBBBC4', stoneAlt: '#E2CBD5', plinth: '#7AC46E', plinthRim: '#A58B78',
            wafer: '#C98A54', icing: '#FFF5F8', roof: '#F26B9A', candy: '#FF4785',
            brass: '#E6B84C', syrup: '#56CCF2', glow: '#FF85B8'
        },
        mint_choco: {
            stone: '#B9C8C4', stoneAlt: '#D2E0DC', plinth: '#68C299', plinthRim: '#8C7A6B',
            wafer: '#704932', icing: '#F2FFF9', roof: '#46C4A0', candy: '#FF6B9D',
            brass: '#DFB352', syrup: '#63E2C6', glow: '#5EEAD4'
        },
        caramel_berry: {
            stone: '#C9BEB4', stoneAlt: '#E0D2C4', plinth: '#82B85E', plinthRim: '#997E68',
            wafer: '#945B2E', icing: '#FFF6E8', roof: '#9E52C9', candy: '#F59E0B',
            brass: '#E8BA4E', syrup: '#7DD3FC', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_frosting;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWell = wellRadius * S;
    const plinthH = 0.20 * S;
    const wellH = 0.92 * S;
    const copingH = 0.14 * S;
    const wellBaseY = plinthH - 0.02 * S;
    const wellTopY = wellBaseY + wellH + copingH;
    const postH = 1.24 * S;
    const eaveY = wellTopY + postH - 0.08 * S;
    const pitchH = roofStyle === 'conical_icing' ? 1.18 * S : 0.88 * S;

    const L = strictLayout({
        S,
        rWell,
        rWellInner: rWell - 0.19 * S,
        rPlinth: rWell + 0.62 * S,
        plinthH,
        wellBaseY,
        wellH,
        copingH,
        wellTopY,
        waterY: wellTopY - 0.18 * S,
        postX: rWell - 0.03 * S,
        rPost: 0.095 * S,
        postH,
        eaveY,
        axleY: wellTopY + postH * 0.52,
        roofW: rWell * 2.58,
        roofD: rWell * 2.38,
        pitchH,
        roofThick: 0.13 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        roofTopY: eaveY + pitchH + (roofStyle === 'conical_icing' ? 0.24 * S : 0.18 * S)
    });

    const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoBottom: 0.56 });
    const matStoneAlt = makeMat('mat_well_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.86, metalness: 0.02, aoBottom: 0.58 });
    const matPlinth = makeMat('mat_well_plinth', 'primary_surface', { color: pal.plinth, roughness: 0.86, metalness: 0.02, aoBottom: 0.52 });
    const matPlinthRim = makeMat('mat_well_plinth_rim', 'stone_mineral', { color: pal.plinthRim, roughness: 0.90, metalness: 0.02, aoBottom: 0.48 });
    const matWafer = makeMat('mat_well_wafer', 'wood_natural', { color: pal.wafer, roughness: 0.72, metalness: 0.02 });
    const matIcing = makeMat('mat_well_icing', 'secondary_trim', { color: pal.icing, roughness: 0.34, metalness: 0.04, surfaceFinish: 'satin' });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.42, metalness: 0.05, microKind: 'roof_tiles' });
    const matCandy = makeMat('mat_well_candy', 'cloth_accent', { color: pal.candy, roughness: 0.26, metalness: 0.06, surfaceFinish: 'glossy' });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSyrup = makeMat('mat_well_syrup', 'glass_clear', { color: pal.syrup, roughness: 0.12, metalness: 0.14, surfaceFinish: 'glossy' });
    const matGlow = makeMat('mat_well_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_frosting;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_stone_alt) matByName.mat_well_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_well_plinth) matByName.mat_well_plinth.color.set(p.plinth);
        if (matByName.mat_well_plinth_rim) matByName.mat_well_plinth_rim.color.set(p.plinthRim);
        if (matByName.mat_well_wafer) matByName.mat_well_wafer.color.set(p.wafer);
        if (matByName.mat_well_icing) matByName.mat_well_icing.color.set(p.icing);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_candy) matByName.mat_well_candy.color.set(p.candy);
        if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
        if (matByName.mat_well_syrup) matByName.mat_well_syrup.color.set(p.syrup);
        if (matByName.mat_well_glow) {
            matByName.mat_well_glow.color.set(g);
            setDayEmissive(matByName.mat_well_glow, g, 0.22);
            setNightEmissive(matByName.mat_well_glow, g, 1.45);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Stepping Stones
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.97, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.98, L.plinthH - 0.03 * S], [L.rPlinth * 0.93, L.plinthH], [0, L.plinthH]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('well_plinth_base', plinthBaseGeo, matPlinthRim));
    animGroup.add(plinthBase);

    const plinthTurfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinth * 0.92, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.93, L.plinthH + 0.015 * S], [L.rPlinth * 0.88, L.plinthH + 0.04 * S],
        [0, L.plinthH + 0.04 * S]
    ], 24);
    const plinthTurf = markNamedPart(makeMesh('well_plinth_turf', plinthTurfGeo, matPlinth));
    animGroup.add(plinthTurf);

    const stepGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.22 * S, 0.025 * S, 2, 2.4);
    const stepCoords = [
        [0.0, L.rWell + 0.24 * S, 0.06],
        [0.20 * S, L.rWell + 0.40 * S, -0.18],
        [-0.22 * S, L.rWell + 0.36 * S, 0.22]
    ];
    for (const [si, [sx, sz, sRot]] of stepCoords.entries()) {
        const st = makeMesh(`wafer_step_${si + 1}`, stepGeo, si % 2 === 0 ? matStoneAlt : matStone);
        st.position.set(sx, L.plinthH + 0.035 * S, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // 2. Hollow Candy-Stone Well Drum, Staggered Cobbles, Frosted Coping & Wishing Water
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rWell * 1.03, 0],
        [L.rWell * 1.01, L.wellH * 0.28],
        [L.rWell * 0.98, L.wellH * 0.72],
        [L.rWell * 1.01, L.wellH],
        [L.rWellInner, L.wellH],
        [L.rWellInner * 0.96, L.wellH * 0.34],
        [0, L.wellH * 0.34]
    ], 24);
    const wellDrum = markNamedPart(makeMesh('well_drum_core', drumGeo, matStone));
    wellDrum.position.set(0, L.wellBaseY, 0);
    animGroup.add(wellDrum);

    const cobbleCount = 10;
    const cobbleArc = (2 * Math.PI * L.rWell) / cobbleCount;
    const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(cobbleArc * 0.86, 0.32 * S, 0.16 * S, 0.045 * S, 2, 2.35));
    for (let row = 0; row < 2; row++) {
        const rowY = L.wellBaseY + (0.24 + row * 0.38) * S;
        const rowOffset = row * (Math.PI / cobbleCount);
        for (let ci = 0; ci < cobbleCount; ci++) {
            const ang = (ci / cobbleCount) * Math.PI * 2 + rowOffset;
            const cMat = (ci + row) % 2 === 0 ? matStoneAlt : matStone;
            const cobble = makeMesh(`well_cobble_${row + 1}_${ci + 1}`, cobbleGeo, cMat);
            const rCob = L.rWell - 0.025 * S;
            cobble.position.set(Math.sin(ang) * rCob, rowY, Math.cos(ang) * rCob);
            cobble.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.06);
            animGroup.add(cobble);
        }
    }
    cobbleGeo.dispose();

    const copingGeo = makeLatheProfile([
        [0, 0],
        [L.rWellInner + 0.02 * S, 0],
        [L.rWell + 0.09 * S, 0.02 * S],
        [L.rWell + 0.11 * S, L.copingH * 0.55],
        [L.rWell + 0.07 * S, L.copingH],
        [L.rWellInner - 0.02 * S, L.copingH],
        [L.rWellInner - 0.03 * S, L.copingH * 0.5],
        [L.rWellInner, 0],
        [0, 0]
    ], 24);
    const copingRim = markNamedPart(makeMesh('well_coping_rim', copingGeo, matIcing));
    copingRim.position.set(0, L.wellBaseY + L.wellH - 0.02 * S, 0);
    animGroup.add(copingRim);

    const dripGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.05, scaleY: 1.38, scaleZ: 0.85, seed: 17 });
    for (let di = 0; di < 8; di++) {
        const ang = (di / 8) * Math.PI * 2 + 0.22;
        const drip = makeMesh(`well_icing_drip_${di + 1}`, dripGeo, matIcing);
        const rDrip = L.rWell + 0.055 * S;
        drip.position.set(Math.sin(ang) * rDrip, L.wellTopY - (0.09 + (di % 2) * 0.04) * S, Math.cos(ang) * rDrip);
        drip.rotation.y = ang;
        animGroup.add(drip);
    }
    dripGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, 0], [L.rWellInner + 0.02 * S, 0], [L.rWellInner + 0.02 * S, 0.04 * S], [0, 0.04 * S]
    ], 20);
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matSyrup, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);

    const rippleGeo = makeTaperedTube(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const rRip = L.rWellInner * 0.52;
            return [Math.cos(a) * rRip, 0, Math.sin(a) * rRip];
        }),
        0.016 * S, 24, 6, { closed: true }
    );
    const waterRipple = makeMesh('well_water_ripple', rippleGeo, matGlow, false);
    waterRipple.position.set(0, L.waterY + 0.042 * S, 0);
    animGroup.add(waterRipple);

    const plaqueGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.025 * S], [0.16 * S, 0.05 * S], [0, 0.05 * S]
    ], 20);
    plaqueGeo.rotateX(Math.PI * 0.5);
    const frontPlaque = markNamedPart(makeMesh('well_front_plaque', plaqueGeo, matBrass));
    frontPlaque.position.set(0, L.wellBaseY + L.wellH * 0.54, L.rWell + 0.04 * S);
    animGroup.add(frontPlaque);

    const emblemMat = makeCanvasDecal('mat_well_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.roof;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.44;
        ctx2d.strokeStyle = pal.icing;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF5F8';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        for (let t = 0; t <= 48; t++) {
            const ang = t * 0.34;
            const rad = (t / 48) * rMax * 0.72;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (t === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.14 });
    mountSurfaceDecal('well_emblem_decal', frontPlaque, emblemMat, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Twin Candy-Wrapped Support Posts, Knee Braces & Tie Beam
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.postH, L.rPost * 2, 0.032 * S, 2, 2.45, 0.90));
    const ribbonGeo = wrapRibbonOnSurface(L.rPost * 1.04, 0.16 * S, L.postH - 0.18 * S, {
        turns: 2.2, samples: 28, thickness: 0.018 * S, width: 0.048 * S, embed: 0.006 * S, profile: 'strap'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matWafer));
        post.position.set(px, L.wellTopY - 0.08 * S + L.postH * 0.5, 0);
        animGroup.add(post);

        const rib = makeMesh(`well_post_ribbon_${tag}`, ribbonGeo, matCandy);
        rib.position.set(px, L.wellTopY - 0.08 * S, 0);
        animGroup.add(rib);

        makeStrutBetween(
            `well_brace_${tag}`,
            [px, L.eaveY - 0.36 * S, 0],
            [px - sgn * 0.30 * S, L.eaveY - 0.02 * S, 0],
            0.038 * S, matWafer, { parent: animGroup, embed: 0.025 * S }
        );
    }
    postGeo.dispose();
    ribbonGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('well_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2.24, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.45)), matWafer));
    tieBeam.position.set(0, L.eaveY - 0.03 * S, 0);
    animGroup.add(tieBeam);

    // 4. Rotary Windlass Axle & Optional Crank + Wishing Bucket
    const crankPivot = mountPivotAtLocal('crank_pivot', animGroup, [0, L.axleY, 0], {
        role: 'windlass_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    const rDrum = 0.082 * S;
    const drumHalfLen = L.postX + 0.06 * S;
    const windlassGeo = makeLatheProfile([
        [0, -drumHalfLen], [rDrum * 0.55, -drumHalfLen], [rDrum * 0.55, -drumHalfLen + 0.16 * S],
        [rDrum, -drumHalfLen + 0.18 * S], [rDrum, drumHalfLen - 0.18 * S],
        [rDrum * 0.55, drumHalfLen - 0.16 * S], [rDrum * 0.55, drumHalfLen], [0, drumHalfLen]
    ], 16);
    windlassGeo.rotateZ(-Math.PI * 0.5);
    const windlassMesh = markNamedPart(makeMesh('windlass_drum', windlassGeo, matWafer));
    crankPivot.add(windlassMesh);

    const ropeCoilGeo = makeLatheProfile([
        [0, -0.22 * S], [rDrum + 0.024 * S, -0.22 * S],
        [rDrum + 0.034 * S, -0.11 * S], [rDrum + 0.028 * S, 0],
        [rDrum + 0.034 * S, 0.11 * S], [rDrum + 0.024 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    ropeCoilGeo.rotateZ(-Math.PI * 0.5);
    const ropeCoil = makeMesh('windlass_rope_coil', ropeCoilGeo, matIcing);
    crankPivot.add(ropeCoil);

    const capGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.085 * S, 0.03 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`windlass_bearing_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sgn * (L.postX + L.rPost * 0.92), L.axleY, 0);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 5. Dual-Silhouette Candy Roof (gabled_wafer | conical_icing)
    const roofGroup = [];
    if (roofStyle === 'gabled_wafer') {
        const roofMesh = markNamedPart(makeMesh('well_roof_gable', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.eaveY, 0);
        animGroup.add(roofMesh);
        roofGroup.push(roofMesh);

        const gHalfD = L.roofD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.025 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gable = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matIcing);
            gable.position.set(sgn * (L.postX - 0.02 * S), L.eaveY, 0);
            animGroup.add(gable);
            roofGroup.push(gable);
        }
        gableGeo.dispose();

        const ridgeBeam = markNamedPart(makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.15 * S, 0.18 * S, 0.04 * S, 2, 2.4)), matIcing));
        ridgeBeam.position.set(0, L.eaveY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);
        roofGroup.push(ridgeBeam);

        const gumGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 31 });
        for (const [gi, gx] of [-L.roofW * 0.34, 0, L.roofW * 0.34].entries()) {
            const gum = makeMesh(`roof_gumdrop_${gi + 1}`, gumGeo, gi === 1 ? matBrass : matCandy);
            gum.position.set(gx, L.eaveY + L.pitchH + 0.16 * S, 0);
            animGroup.add(gum);
        }
        gumGeo.dispose();

        const eaveBallGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 42 });
        for (const sz of [-1, 1]) {
            const ez = sz * (L.roofD * 0.48);
            const ey = L.eaveY + evalFlaredRoofY(0, ez, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.02 * S;
            for (let bi = 0; bi < 4; bi++) {
                const bx = -L.roofW * 0.36 + (bi / 3) * (L.roofW * 0.72);
                const ball = makeMesh(`eave_icing_${sz > 0 ? 'f' : 'b'}_${bi + 1}`, eaveBallGeo, matIcing);
                ball.position.set(bx, ey, ez);
                animGroup.add(ball);
            }
        }
        eaveBallGeo.dispose();
    } else {
        const rConeBase = L.rWell * 1.48;
        const coneGeo = makeLatheProfile([
            [0, -0.04 * S],
            [rConeBase * 0.94, -0.04 * S],
            [rConeBase, 0.03 * S],
            [rConeBase * 0.72, L.pitchH * 0.34],
            [rConeBase * 0.38, L.pitchH * 0.70],
            [0.08 * S, L.pitchH * 0.95],
            [0, L.pitchH]
        ], 24);
        const coneMesh = markNamedPart(makeMesh('well_roof_cone', coneGeo, matRoof));
        coneMesh.position.set(0, L.eaveY, 0);
        animGroup.add(coneMesh);
        roofGroup.push(coneMesh);

        const coneRibbonGeo = wrapRibbonOnSurface(
            (y) => {
                const t = Math.max(0, Math.min(1, y / L.pitchH));
                return rConeBase * (1 - t * 0.88) + 0.012 * S;
            },
            0.08 * S, L.pitchH * 0.86,
            { turns: 2.5, samples: 36, thickness: 0.026 * S, width: 0.068 * S, embed: 0.008 * S, profile: 'strap' }
        );
        const coneRibbon = makeMesh('roof_icing_ribbon', coneRibbonGeo, matIcing);
        coneRibbon.position.set(0, L.eaveY, 0);
        animGroup.add(coneRibbon);
        roofGroup.push(coneRibbon);

        const starPts = [];
        for (let si = 0; si < 10; si++) {
            const ang = (si / 10) * Math.PI * 2 + Math.PI * 0.5;
            const rSt = si % 2 === 0 ? 0.14 * S : 0.062 * S;
            starPts.push([Math.cos(ang) * rSt, Math.sin(ang) * rSt]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.055 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const starFinial = markNamedPart(makeMesh('roof_star_finial', starGeo, matBrass));
        starFinial.position.set(0, L.eaveY + L.pitchH + 0.10 * S, 0);
        animGroup.add(starFinial);
        roofGroup.push(starFinial);

        const brimBallGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 53 });
        for (let bi = 0; bi < 8; bi++) {
            const ang = (bi / 8) * Math.PI * 2;
            const bMesh = makeMesh(`cone_brim_icing_${bi + 1}`, brimBallGeo, matIcing);
            bMesh.position.set(Math.cos(ang) * (rConeBase - 0.04 * S), L.eaveY + 0.01 * S, Math.sin(ang) * (rConeBase - 0.04 * S));
            animGroup.add(bMesh);
        }
        brimBallGeo.dispose();
    }

    // 6. Hero Asymmetric Accents: Rotary Crank, Wishing Bucket, Candy-Cane Lantern & Lollipop Cluster
    if (hasCandyLampAndBucket) {
        const crankX = L.postX + L.rPost + 0.08 * S;
        makeStrutBetween('crank_arm_vert', [crankX, 0, 0], [crankX, 0.20 * S, 0.04 * S], 0.022 * S, matBrass, { parent: crankPivot, embed: 0.018 * S });
        const crankHandle = markNamedPart(makeMesh('crank_handle', makeRoundedBox(0.18 * S, 0.058 * S, 0.058 * S, 0.024 * S, 2, 2.5), matCandy));
        crankHandle.position.set(crankX + 0.08 * S, 0.20 * S, 0.04 * S);
        crankPivot.add(crankHandle);

        const bucketTopY = L.wellTopY + 0.24 * S;
        const bucketH = 0.26 * S;
        const rBucketTop = 0.145 * S;
        const rBucketBot = 0.11 * S;
        makeStrutBetween('bucket_rope', [0, L.axleY - rDrum * 0.5, 0], [0, bucketTopY + 0.11 * S, 0], 0.015 * S, matIcing, { parent: animGroup, embed: 0.02 * S });

        const bucketGeo = makeLatheProfile([
            [0, 0], [rBucketBot, 0], [rBucketTop, bucketH],
            [rBucketTop - 0.022 * S, bucketH], [rBucketBot - 0.02 * S, 0.03 * S], [0, 0.03 * S]
        ], 16);
        const bucketMesh = markNamedPart(makeMesh('well_bucket_body', bucketGeo, matWafer));
        bucketMesh.position.set(0, bucketTopY - bucketH, 0);
        animGroup.add(bucketMesh);

        for (const [hi, hy, hr] of [[1, 0.06 * S, rBucketBot + 0.012 * S], [2, 0.20 * S, rBucketTop - 0.004 * S]]) {
            const hoopGeo = makeTaperedTube(
                Array.from({ length: 16 }, (_, i) => {
                    const a = (i / 16) * Math.PI * 2;
                    return [Math.cos(a) * hr, 0, Math.sin(a) * hr];
                }),
                0.014 * S, 20, 6, { closed: true }
            );
            const hoop = makeMesh(`well_bucket_hoop_${hi}`, hoopGeo, matBrass);
            hoop.position.set(0, bucketTopY - bucketH + hy, 0);
            animGroup.add(hoop);
        }

        const bailGeo = makeTaperedTube([
            [-rBucketTop + 0.01 * S, 0, 0],
            [-rBucketTop * 0.72, 0.095 * S, 0],
            [0, 0.125 * S, 0],
            [rBucketTop * 0.72, 0.095 * S, 0],
            [rBucketTop - 0.01 * S, 0, 0]
        ], 0.014 * S, 14, 6);
        const bail = makeMesh('well_bucket_bail', bailGeo, matBrass);
        bail.position.set(0, bucketTopY - 0.01 * S, 0);
        animGroup.add(bail);

        // Front-Left Asymmetric Candy-Cane Lantern Post (clamped inside plinth)
        const lampX = L.rWell * 0.92;
        const lampZ = L.rWell * 0.86;
        const caneGeo = makeTaperedTube([
            [0, 0, 0],
            [0, 0.72 * S, 0],
            [0, 1.18 * S, 0.03 * S],
            [0, 1.34 * S, 0.14 * S],
            [0, 1.24 * S, 0.24 * S]
        ], [0.052 * S, 0.044 * S, 0.040 * S, 0.036 * S, 0.032 * S], 18, 10);
        const canePost = markNamedPart(makeMesh('candy_lantern_post', caneGeo, matCandy));
        canePost.position.set(lampX, L.plinthH, lampZ);
        animGroup.add(canePost);

        const lanternY = L.plinthH + 1.06 * S;
        const lanternZ = lampZ + 0.24 * S;
        makeStrutBetween('lantern_hang_link', [lampX, L.plinthH + 1.24 * S, lanternZ], [lampX, lanternY + 0.11 * S, lanternZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.07 * S, 0.06 * S], [0, 0.09 * S]], 12);
        const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lampX, lanternY + 0.07 * S, lanternZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.095 * S, 0.035 * S], [0, 0.035 * S]], 12);
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lampX, lanternY - 0.105 * S, lanternZ);
        animGroup.add(lanBase);

        const lanCoreGeo = makeRoundedBox(0.13 * S, 0.16 * S, 0.13 * S, 0.038 * S, 2, 2.4);
        const lanCore = markNamedPart(makeMesh('lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lampX, lanternY, lanternZ);
        animGroup.add(lanCore);

        // Rear-Right Asymmetric Lollipop & Gumdrop Cluster (4-View & Back-3/4 Polish)
        const lolliSpecs = [
            [-L.rWell * 0.94, -L.rWell * 0.78, 0.72 * S, 0.17 * S, 0.24, matCandy],
            [-L.rWell * 0.68, -L.rWell * 0.98, 0.54 * S, 0.13 * S, -0.32, matRoof]
        ];
        for (const [li, [lx, lz, lh, rLol, lRot, lMat]] of lolliSpecs.entries()) {
            makeStrutBetween(`lollipop_stick_${li + 1}`, [lx, L.plinthH, lz], [lx, L.plinthH + lh, lz], 0.022 * S, matIcing, { parent: animGroup, embed: 0.025 * S });
            const headGeo = makeLatheProfile([
                [0, -0.042 * S], [rLol * 0.85, -0.042 * S], [rLol, 0], [rLol * 0.85, 0.042 * S], [0, 0.042 * S]
            ], 18);
            headGeo.rotateX(Math.PI * 0.5);
            const head = makeMesh(`lollipop_head_${li + 1}`, headGeo, lMat);
            head.position.set(lx, L.plinthH + lh + rLol * 0.72, lz);
            head.rotation.y = lRot;
            animGroup.add(head);
        }

        const bushGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1, seed: 71 });
        const bushCoords = [
            [-L.rWell * 0.98, -L.rWell * 0.48, matCandy],
            [L.rWell * 0.96, -L.rWell * 0.62, matRoof],
            [-L.rWell * 0.82, L.rWell * 0.72, matIcing]
        ];
        for (const [bi, [bx, bz, bMat]] of bushCoords.entries()) {
            const bush = makeMesh(`gumdrop_bush_${bi + 1}`, bushGeo, bMat);
            bush.position.set(bx, L.plinthH + 0.11 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rWell + 0.36 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.waterY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });

    addAutoCollider([plinthBase, wellDrum, copingRim], { name: 'col_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}