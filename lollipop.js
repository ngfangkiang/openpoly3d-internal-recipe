// Asset: lollipop | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'lollipop',
    name: 'Swirl Lollipop',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'sweet_treat'],
    sceneTags: ['lollipop', 'candy', 'sweet', 'food', 'pickup', 'carnival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'blueberry', 'mint_melon', 'rainbow_pop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        candyRadius: { type: 'number', group: 'proportion', default: 0.135, min: 0.10, max: 0.17, step: 0.01 },
        hasWrapperAndBow: { type: 'boolean', group: 'structure', default: true },
        hasSprinkles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Strawberry Swirl',
            values: { flavor: 'strawberry', accentColor: '', candyRadius: 0.135, hasWrapperAndBow: true, hasSprinkles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Mint Pop',
            values: { flavor: 'mint_melon', accentColor: '', candyRadius: 0.10, hasWrapperAndBow: false, hasSprinkles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Carnival Swirl',
            values: { flavor: 'rainbow_pop', accentColor: '', candyRadius: 0.17, hasWrapperAndBow: true, hasSprinkles: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Starlight Sugar Pop',
            values: { flavor: 'blueberry', accentColor: '#00E5FF', candyRadius: 0.14, hasWrapperAndBow: true, hasSprinkles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unwrapped Berry Swirl',
            values: { flavor: 'blueberry', accentColor: '#FF3B6B', candyRadius: 0.15, hasWrapperAndBow: false, hasSprinkles: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frosted_donut', 'strawberry_cupcake', 'cotton_candy_cone', 'gingerbread_cookie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'blueberry', 'mint_melon', 'rainbow_pop'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const candyRadius = clamp(options.candyRadius, 0.10, 0.17, 0.135);
    const hasWrapperAndBow = options.hasWrapperAndBow !== undefined ? Boolean(options.hasWrapperAndBow) : true;
    const hasSprinkles = options.hasSprinkles !== undefined ? Boolean(options.hasSprinkles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, candyRadius, hasWrapperAndBow, hasSprinkles, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const FLAVORS = {
        strawberry: { base: '#FF5C7A', swirl: '#FFF6E5', ribbon: '#C93B4B', sprinkle: '#FFD166', core: '#FF9E2C' },
        blueberry: { base: '#3A7BFF', swirl: '#EEF5FB', ribbon: '#2F6FD6', sprinkle: '#FF8A80', core: '#00E5FF' },
        mint_melon: { base: '#3BC48D', swirl: '#FFF6E5', ribbon: '#2E8B63', sprinkle: '#FF7096', core: '#7CFFB2' },
        rainbow_pop: { base: '#FF7A45', swirl: '#FFE45E', ribbon: '#FF3B6B', sprinkle: '#4CC9F0', core: '#FF3B6B' }
    };
    const pal = FLAVORS[flavor] || FLAVORS.strawberry;
    const primaryHex = resolveHex(accentColor, pal.base);
    const coreHex = resolveHex(accentColor, pal.core);

    const rCandy = candyRadius * S;
    const candyThick = Math.max(0.044 * S, rCandy * 0.40);
    const plinthH = 0.036 * S;
    const stickLen = 0.245 * S;
    const neckY = plinthH + stickLen;
    const candyCenterY = neckY + rCandy * 0.94;

    const L = strictLayout({
        S,
        rCandy,
        candyThick,
        halfCandyThick: candyThick * 0.5,
        plinthH,
        rPlinth: Math.max(0.074 * S, rCandy * 0.58),
        rStick: 0.0125 * S,
        rFerrule: 0.022 * S,
        stickLen,
        neckY,
        candyCenterY,
        rTag: 0.028 * S,
        hasWrapperAndBow,
        hasSprinkles
    });

    const matCandyBase = makeMat('mat_candy_base', 'organic_skin', {
        color: primaryHex,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        aoMode: 'warm'
    });
    const matCandySwirl = makeMat('mat_candy_swirl', 'primary_surface', {
        color: pal.swirl,
        roughness: 0.16,
        metalness: 0.03,
        clearcoat: 0.78,
        clearcoatRoughness: 0.12,
        aoMode: 'warm'
    });
    const matSprinkle = makeMat('mat_candy_sprinkle', 'secondary_trim', {
        color: pal.sprinkle,
        roughness: 0.20,
        metalness: 0.04,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14
    });
    const matSugarCore = makeMat('mat_sugar_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matStick = makeMat('mat_paper_stick', 'wood_natural', {
        color: '#F3E9D8',
        roughness: 0.86,
        metalness: 0.0,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matPlinthWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.76,
        metalness: 0.02
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.62,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWrapper = makeMat('mat_cellophane_wrap', 'glass_clear', {
        color: '#EEF8FF',
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matTagCard = makeMat('mat_tag_card', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.78,
        metalness: 0.0
    });

    const matTagDecal = makeCanvasDecal('mat_lollipop_seal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = primaryHex;
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.42, rOut = w * 0.20, rIn = w * 0.09;
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET', w * 0.5, h * 0.74, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FLAVORS[applied.flavor] || FLAVORS.strawberry;
        const baseC = rHex(applied.accentColor, p.base);
        const coreC = rHex(applied.accentColor, p.core);
        if (matByName.mat_candy_base) matByName.mat_candy_base.color.set(baseC);
        if (matByName.mat_candy_swirl) matByName.mat_candy_swirl.color.set(p.swirl);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
        if (matByName.mat_candy_sprinkle) matByName.mat_candy_sprinkle.color.set(p.sprinkle);
        if (matByName.mat_sugar_core) {
            matByName.mat_sugar_core.color.set(coreC);
            setDayEmissive(matByName.mat_sugar_core, coreC, 0.25);
            setNightEmissive(matByName.mat_sugar_core, coreC, 1.45);
        }
    });

    // 1. Grounded Wooden Display Plinth & Brass Ferrule
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.03, L.plinthH * 0.36],
        [L.rPlinth * 0.88, L.plinthH * 0.68],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('lollipop_base_plinth', plinthGeo, matPlinthWood)));
    plinthGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.006 * S],
        [L.rFerrule * 1.18, L.plinthH - 0.006 * S],
        [L.rFerrule * 1.05, L.plinthH + 0.010 * S],
        [L.rStick * 1.24, L.plinthH + 0.026 * S],
        [0, L.plinthH + 0.026 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('lollipop_brass_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`lollipop_plinth_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rPlinth * 0.90, L.plinthH * 0.54, Math.sin(a) * L.rPlinth * 0.90);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 2. Matte Rolled-Paper Stick & Spiral Seam Band
    const stickGeo = makeLatheProfile([
        [0, L.plinthH - 0.012 * S],
        [L.rStick * 1.04, L.plinthH - 0.012 * S],
        [L.rStick, L.neckY],
        [L.rStick * 0.92, L.candyCenterY],
        [0, L.candyCenterY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('lollipop_stick', stickGeo, matStick)));
    stickGeo.dispose();

    const gripBandGeo = wrapRibbonOnSurface(L.rStick, L.plinthH + 0.045 * S, L.neckY - 0.045 * S, {
        turns: 2.5,
        samples: 28,
        thickness: 0.0028 * S,
        width: 0.008 * S,
        embed: 0.0012 * S,
        profile: 'strap'
    });
    animGroup.add(makeMesh('lollipop_stick_band', gripBandGeo, matBrass));
    gripBandGeo.dispose();

    // 3. Hero Glossy Swirl Candy Disc & Front/Back 3D Spiral Ropes
    const discGeo = makeLatheProfile([
        [0, -L.halfCandyThick],
        [L.rCandy * 0.62, -L.halfCandyThick * 0.96],
        [L.rCandy * 0.92, -L.halfCandyThick * 0.72],
        [L.rCandy, -L.halfCandyThick * 0.28],
        [L.rCandy, L.halfCandyThick * 0.28],
        [L.rCandy * 0.92, L.halfCandyThick * 0.72],
        [L.rCandy * 0.62, L.halfCandyThick * 0.96],
        [0, L.halfCandyThick]
    ], 24);
    discGeo.rotateX(Math.PI * 0.5);
    const discMesh = markNamedPart(makeMesh('lollipop_candy_disc', discGeo, matCandyBase));
    discMesh.position.set(0, L.candyCenterY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const rimPts = [];
    for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rCandy * 0.98, L.candyCenterY + Math.sin(a) * L.rCandy * 0.98, 0]);
    }
    const rimGeo = makeTaperedTube(rimPts, L.halfCandyThick * 0.44, 28, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('lollipop_candy_rim', rimGeo, matCandySwirl)));
    rimGeo.dispose();

    const evalDiscFaceZ = (r) => {
        const u = Math.min(1, r / L.rCandy);
        return L.halfCandyThick * (0.94 - 0.30 * u * u);
    };

    for (const [sideTag, zSign] of [['front', 1], ['back', -1]]) {
        for (const [armIdx, phaseOffset, matSwirl] of [
            [1, 0, matCandySwirl],
            [2, Math.PI, matCandyBase]
        ]) {
            const pts = [];
            const radii = [];
            const steps = 32;
            const rMax = L.rCandy * 0.88;
            for (let k = 0; k <= steps; k++) {
                const t = k / steps;
                const theta = phaseOffset + t * Math.PI * 4.6;
                const rr = 0.014 * S + t * (rMax - 0.014 * S);
                const zz = zSign * (evalDiscFaceZ(rr) + 0.002 * S);
                pts.push([Math.cos(theta) * rr, L.candyCenterY + Math.sin(theta) * rr, zz]);
                const ropeR = (0.0085 + 0.0045 * Math.sin(t * Math.PI)) * S;
                radii.push(ropeR);
            }
            const swirlGeo = makeTaperedTube(pts, radii, 32, 7, { capEnds: true });
            animGroup.add(makeMesh(`lollipop_swirl_${sideTag}_${armIdx}`, swirlGeo, matSwirl));
            swirlGeo.dispose();
        }
    }

    // 4. Center Sugar-Crystal Star Core (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.candyCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rr = i % 2 === 0 ? L.rCandy * 0.22 : L.rCandy * 0.10;
        starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [sTag, zDir] of [['front', 1], ['back', -1]]) {
        const starMesh = makeMesh(`lollipop_core_star_${sTag}`, starGeo, matSugarCore);
        starMesh.position.set(0, 0, zDir * (L.halfCandyThick + 0.003 * S));
        corePivot.add(starMesh);
    }
    starGeo.dispose();

    // 5. Optional Translucent Wrapper Skirt, Satin Ribbon Bow & Hang Tag
    if (L.hasWrapperAndBow) {
        const wrapSkirtGeo = makeLatheProfile([
            [L.rStick * 1.15, L.neckY + 0.022 * S],
            [L.rStick * 1.38, L.neckY],
            [L.rStick * 2.55, L.neckY - 0.036 * S],
            [L.rStick * 3.15, L.neckY - 0.068 * S],
            [L.rStick * 2.75, L.neckY - 0.072 * S],
            [L.rStick * 1.15, L.neckY - 0.006 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('lollipop_wrapper_skirt', wrapSkirtGeo, matWrapper, false)));
        wrapSkirtGeo.dispose();

        const knotGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.3);
        const knotMesh = markNamedPart(makeMesh('lollipop_ribbon_knot', knotGeo, matRibbon));
        knotMesh.position.set(0, L.neckY - 0.004 * S, L.rStick + 0.008 * S);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [bTag, xSign] of [['l', 1], ['r', -1]]) {
            const loopPts = [
                [0, L.neckY - 0.004 * S, L.rStick + 0.010 * S],
                [xSign * 0.038 * S, L.neckY + 0.024 * S, L.rStick + 0.020 * S],
                [xSign * 0.064 * S, L.neckY + 0.002 * S, L.rStick + 0.014 * S],
                [xSign * 0.036 * S, L.neckY - 0.022 * S, L.rStick + 0.012 * S],
                [0, L.neckY - 0.006 * S, L.rStick + 0.010 * S]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.006 * S, 0.013 * S, 0.015 * S, 0.011 * S, 0.006 * S], 16, 6, {
                profile: 'ribbon',
                aspect: 1.55,
                normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`lollipop_bow_loop_${bTag}`, loopGeo, matRibbon));
            loopGeo.dispose();

            const tailPts = [
                [xSign * 0.008 * S, L.neckY - 0.010 * S, L.rStick + 0.012 * S],
                [xSign * 0.026 * S, L.neckY - 0.046 * S, L.rStick + 0.024 * S],
                [xSign * (0.044 + (xSign > 0 ? 0.008 : 0.0)) * S, L.neckY - 0.088 * S, L.rStick + 0.018 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.012 * S, 0.014 * S], 12, 6, {
                profile: 'ribbon',
                aspect: 1.65,
                normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`lollipop_bow_tail_${bTag}`, tailGeo, matRibbon));
            tailGeo.dispose();
        }

        const tagX = 0.046 * S;
        const tagY = L.neckY - 0.056 * S;
        const tagZ = L.rStick + 0.028 * S;
        const tagLinkPts = [
            [0.006 * S, L.neckY - 0.008 * S, L.rStick + 0.014 * S],
            [tagX * 0.62, L.neckY - 0.024 * S, tagZ * 0.85],
            [tagX, tagY + L.rTag * 0.82, tagZ]
        ];
        const tagLinkGeo = makeTaperedTube(tagLinkPts, 0.0024 * S, 10, 6);
        animGroup.add(makeMesh('lollipop_tag_cord', tagLinkGeo, matBrass));
        tagLinkGeo.dispose();

        const tagDiscGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rTag, -0.004 * S],
            [L.rTag * 1.04, 0],
            [L.rTag, 0.004 * S],
            [0, 0.004 * S]
        ], 16);
        tagDiscGeo.rotateX(Math.PI * 0.5);
        const tagDisc = markNamedPart(makeMesh('lollipop_hang_tag', tagDiscGeo, matTagCard));
        tagDisc.position.set(tagX, tagY, tagZ);
        tagDisc.rotation.set(0, 0.16, -0.14);
        animGroup.add(tagDisc);
        tagDiscGeo.dispose();

        const sealDiam = L.rTag * 1.76;
        mountSurfaceDecal('decal_lollipop_seal', tagDisc, matTagDecal, [sealDiam, sealDiam], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 6. Optional Glossy Sugar Sprinkles (Front & Back)
    if (L.hasSprinkles) {
        const sprGeo = makeRoundedBox(0.014 * S, 0.0065 * S, 0.0065 * S, 0.0025 * S, 1, 2.4);
        const sprCoords = [
            [0.36, 0.58], [-0.46, 0.44], [0.64, -0.22],
            [-0.58, -0.34], [0.18, -0.66], [-0.14, 0.68]
        ];
        for (const [sideTag, zSign] of [['front', 1], ['back', -1]]) {
            for (const [idx, pair] of sprCoords.entries()) {
                const sx = pair[0] * L.rCandy;
                const sy = pair[1] * L.rCandy;
                const rr = Math.hypot(sx, sy);
                const sz = zSign * (evalDiscFaceZ(rr) + 0.0025 * S);
                const sprMat = idx % 2 === 0 ? matSprinkle : matCandySwirl;
                const spr = makeMesh(`lollipop_sprinkle_${sideTag}_${idx + 1}`, sprGeo, sprMat);
                spr.position.set(sx, L.candyCenterY + sy, sz);
                spr.rotation.set(0, 0, (rand() - 0.5) * Math.PI);
                animGroup.add(spr);
            }
        }
        sprGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.candyCenterY * 0.72, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lollipop_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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