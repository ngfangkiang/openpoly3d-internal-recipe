// Asset: blueberry | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary vinyl_chibi blueberry cluster pickup with star calyx, morning dewdrops, woven dish & botanical sprig.

export const meta = {
    id: 'blueberry',
    name: 'Blueberry',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['blueberry', 'berry', 'fruit', 'food', 'pickup', 'culinary', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'ripe_cobalt', options: ['ripe_cobalt', 'frost_bloom', 'wild_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasLeafAndBasket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Harvest Trio', values: { ripeness: 'ripe_cobalt', accentColor: '', berryCount: 3, hasLeafAndBasket: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Wild Berry', values: { ripeness: 'wild_violet', accentColor: '', berryCount: 1, hasLeafAndBasket: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Frost-Bloom Basket', values: { ripeness: 'frost_bloom', accentColor: '', berryCount: 5, hasLeafAndBasket: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dew Cluster', values: { ripeness: 'ripe_cobalt', accentColor: '#00E5FF', berryCount: 3, hasLeafAndBasket: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Quartet', values: { ripeness: 'frost_bloom', accentColor: '#8FD3F4', berryCount: 4, hasLeafAndBasket: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['strawberry_shortcake', 'honey_jar_pickup', 'wooden_fruit_crate', 'golden_apple_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['ripe_cobalt', 'frost_bloom', 'wild_violet'], 'ripe_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryCount = clampInt(options.berryCount, 1, 5, 3);
    const hasLeafAndBasket = options.hasLeafAndBasket !== undefined ? Boolean(options.hasLeafAndBasket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, berryCount, hasLeafAndBasket, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ripe_cobalt: { berry: '#36549E', calyx: '#232B52', leaf: '#489E4A', stem: '#7A5230', basket: '#B07B4A', nectar: '#5CE1FF' },
        frost_bloom: { berry: '#5A7CC2', calyx: '#344173', leaf: '#52A868', stem: '#845D3A', basket: '#C2905E', nectar: '#8FE8FF' },
        wild_violet: { berry: '#4B3E8C', calyx: '#291F4F', leaf: '#3E8A4E', stem: '#6E4726', basket: '#9C6B3F', nectar: '#B388FF' }
    };
    const pal = PALETTES[ripeness] || PALETTES.ripe_cobalt;
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const L = strictLayout({
        S,
        berryCount,
        hasLeafAndBasket,
        rHero: 0.098 * S,
        heroH: 0.172 * S,
        dishH: 0.056 * S,
        dishFloorY: 0.018 * S,
        rDishInner: 0.215 * S,
        rDishOuter: 0.242 * S,
        yBase: hasLeafAndBasket ? 0.014 * S : 0.0,
        rDew: 0.015 * S,
        pickupCenterY: (hasLeafAndBasket ? 0.115 : 0.095) * S
    });

    const matBerry = makeMat('mat_blueberry_skin', 'organic_skin', {
        color: pal.berry,
        roughness: 0.52,
        metalness: 0.02,
        aoMode: 'warm',
        aoAxis: 'y',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matCalyx = makeMat('mat_blueberry_calyx', 'secondary_trim', {
        color: pal.calyx,
        roughness: 0.72,
        metalness: 0.02,
        aoMode: 'warm',
        aoAxis: 'y'
    });
    const matLeaf = makeMat('mat_blueberry_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.44,
        metalness: 0.03,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_blueberry_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matBasket = makeMat('mat_berry_basket', 'wood_natural', {
        color: pal.basket,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'woven_basket',
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_basket_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_morning_dew', 'glass_clear', {
        color: '#E6F8FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.56,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matNectar = makeMat('mat_nectar_core', 'emissive_core', {
        color: nectarHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: nectarHex,
        emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: nectarHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: nectarHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_berry_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5230';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#36549E';
        ctx.beginPath();
        ctx.arc(w * 0.22, h * 0.50, h * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#489E4A';
        ctx.beginPath();
        ctx.ellipse(w * 0.28, h * 0.30, h * 0.14, h * 0.07, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3A281A';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH BERRY', w * 0.38, h * 0.52, w * 0.56);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.ripe_cobalt;
        const glow = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_blueberry_skin) matByName.mat_blueberry_skin.color.set(p.berry);
        if (matByName.mat_blueberry_calyx) matByName.mat_blueberry_calyx.color.set(p.calyx);
        if (matByName.mat_blueberry_leaf) matByName.mat_blueberry_leaf.color.set(p.leaf);
        if (matByName.mat_blueberry_stem) matByName.mat_blueberry_stem.color.set(p.stem);
        if (matByName.mat_berry_basket) matByName.mat_berry_basket.color.set(p.basket);
        if (matByName.mat_nectar_core) {
            matByName.mat_nectar_core.color.set(glow);
            setDayEmissive(matByName.mat_nectar_core, glow, 0.12);
            setNightEmissive(matByName.mat_nectar_core, glow, 1.35);
        }
    });

    const buildBerry = (prefix, rB, hB, posXYZ, tiltXZ, isHero) => {
        const berryGrp = new THREE.Group();
        berryGrp.name = `${prefix}_group`;
        berryGrp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        berryGrp.rotation.set(tiltXZ[0], tiltXZ[1], tiltXZ[2]);

        const bodyGeo = makeLatheProfile([
            [0, 0],
            [rB * 0.44, 0],
            [rB * 0.78, hB * 0.12],
            [rB * 0.98, hB * 0.36],
            [rB * 1.00, hB * 0.54],
            [rB * 0.90, hB * 0.76],
            [rB * 0.62, hB * 0.93],
            [rB * 0.36, hB * 0.97],
            [rB * 0.28, hB * 0.87],
            [0, hB * 0.84]
        ], isHero ? 20 : 14);
        const bodyMesh = makeMesh(`${prefix}_body`, bodyGeo, matBerry);
        berryGrp.add(isHero ? markNamedPart(bodyMesh) : bodyMesh);
        bodyGeo.dispose();

        const rCalyxRing = rB * 0.34;
        const calyxRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCalyxRing * 0.70, hB * 0.88],
            [rCalyxRing * 1.12, hB * 0.93],
            [rCalyxRing * 1.02, hB * 1.00],
            [rCalyxRing * 0.72, hB * 0.96]
        ], 10));
        berryGrp.add(makeMesh(`${prefix}_calyx_rim`, calyxRimGeo, matCalyx));
        calyxRimGeo.dispose();

        const lobeW = rB * 0.24;
        const lobeH = rB * 0.18;
        const lobeD = rB * 0.11;
        const lobeGeo = makeRoundedBox(lobeW, lobeH, lobeD, lobeD * 0.38, 1, 2.2, 0.52);
        const lobeCount = 5;
        for (let i = 0; i < lobeCount; i++) {
            const ang = (i / lobeCount) * Math.PI * 2 + (isHero ? 0.18 : 0.45);
            const lobe = makeMesh(`${prefix}_calyx_lobe_${i + 1}`, lobeGeo, matCalyx);
            lobe.position.set(
                Math.sin(ang) * rCalyxRing * 0.98,
                hB * 0.955,
                Math.cos(ang) * rCalyxRing * 0.98
            );
            lobe.rotation.set(0.46, ang, 0);
            berryGrp.add(lobe);
        }
        lobeGeo.dispose();

        const pistilGeo = makeSmoothBlob(rB * 0.11, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.85, seed: 11 });
        const pistil = makeMesh(`${prefix}_pistil`, pistilGeo, matCalyx);
        pistil.position.set(0, hB * 0.865, 0);
        berryGrp.add(pistil);
        pistilGeo.dispose();

        if (isHero) {
            const stamenGeo = new THREE.SphereGeometry(rB * 0.048, 7, 6);
            for (let i = 0; i < 5; i++) {
                const ang = ((i + 0.5) / 5) * Math.PI * 2 + 0.18;
                const st = makeMesh(`${prefix}_stamen_${i + 1}`, stamenGeo, matNectar, false);
                st.position.set(Math.sin(ang) * rCalyxRing * 0.54, hB * 0.905, Math.cos(ang) * rCalyxRing * 0.54);
                berryGrp.add(st);
            }
            stamenGeo.dispose();

            const dewCoords = [
                [0.42, 0.72, 1.0],
                [-0.68, 0.64, 0.82],
                [1.85, 0.68, 0.78],
                [-2.25, 0.74, 0.88]
            ];
            for (let di = 0; di < dewCoords.length; di++) {
                const [az, uH, sc] = dewCoords[di];
                const rSurf = rB * (0.94 - (uH - 0.55) * 0.85);
                const dewGeo = makeSmoothBlob(L.rDew * sc, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.05, seed: 30 + di });
                const dew = makeMesh(`${prefix}_dewdrop_${di + 1}`, dewGeo, matDew, false);
                dew.position.set(Math.sin(az) * rSurf, hB * uH, Math.cos(az) * rSurf);
                dew.rotation.set(0.32 * Math.cos(az), az, -0.32 * Math.sin(az));
                berryGrp.add(dew);
                dewGeo.dispose();
            }
        }

        animGroup.add(berryGrp);
        return berryGrp;
    };

    const heroOffsetX = berryCount > 1 ? -0.010 * S : 0;
    const heroOffsetZ = berryCount > 1 ? 0.008 * S : 0;
    buildBerry(
        'hero_blueberry',
        L.rHero,
        L.heroH,
        [heroOffsetX, L.yBase, heroOffsetZ],
        [0.04, 0.12, -0.05],
        true
    );

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [heroOffsetX, L.yBase + L.heroH * 0.91, heroOffsetZ], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    });
    const nectarBeadGeo = makeSmoothBlob(L.rHero * 0.12, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.85, seed: 7 });
    corePivot.add(markNamedPart(makeMesh('blueberry_nectar_core', nectarBeadGeo, matNectar, false)));
    nectarBeadGeo.dispose();

    const companionSpecs = [
        { ang: 0.62, dist: 0.124 * S, rScale: 0.76, hScale: 0.74, tilt: [0.10, 0.4, -0.14] },
        { ang: -2.08, dist: 0.126 * S, rScale: 0.72, hScale: 0.72, tilt: [-0.12, -0.8, 0.10] },
        { ang: -0.78, dist: 0.122 * S, rScale: 0.69, hScale: 0.70, tilt: [0.08, 1.2, 0.12] },
        { ang: 2.38, dist: 0.124 * S, rScale: 0.66, hScale: 0.68, tilt: [-0.09, -1.6, -0.11] }
    ];
    for (let i = 0; i < Math.min(berryCount - 1, companionSpecs.length); i++) {
        const sp = companionSpecs[i];
        const jx = (rand() - 0.5) * 0.006 * S;
        const jz = (rand() - 0.5) * 0.006 * S;
        buildBerry(
            `companion_berry_${i + 1}`,
            L.rHero * sp.rScale,
            L.heroH * sp.hScale,
            [Math.sin(sp.ang) * sp.dist + jx, L.yBase, Math.cos(sp.ang) * sp.dist + jz],
            sp.tilt,
            false
        );
    }

    if (hasLeafAndBasket) {
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDishOuter * 0.84, 0],
            [L.rDishOuter * 0.94, L.dishH * 0.28],
            [L.rDishOuter, L.dishH * 0.88],
            [L.rDishOuter * 0.96, L.dishH],
            [L.rDishInner, L.dishH],
            [L.rDishInner * 0.96, L.dishFloorY],
            [0, L.dishFloorY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('berry_woven_dish', dishGeo, matBasket)));
        dishGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rDishInner * 0.98, L.dishH - 0.006 * S],
            [L.rDishOuter * 1.03, L.dishH - 0.004 * S],
            [L.rDishOuter * 1.03, L.dishH + 0.010 * S],
            [L.rDishInner * 0.98, L.dishH + 0.008 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('berry_dish_rim', rimGeo, matStem)));
        rimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const riv = makeMesh(`dish_rim_rivet_${i + 1}`, rivetGeo, matHardware);
            riv.position.set(Math.sin(ang) * L.rDishOuter * 1.01, L.dishH + 0.003 * S, Math.cos(ang) * L.rDishOuter * 1.01);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const plaqueMesh = markNamedPart(makeMesh('dish_front_plaque', plaqueGeo, matStem));
        plaqueMesh.position.set(0, L.dishH * 0.54, L.rDishOuter - 0.002 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('berry_tag_decal', plaqueMesh, matTagDecal, [0.080 * S, 0.030 * S], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const stemPts = [
            [heroOffsetX + 0.012 * S, L.yBase + L.heroH * 0.72, heroOffsetZ - L.rHero * 0.42],
            [heroOffsetX + 0.048 * S, L.yBase + L.heroH * 1.12, heroOffsetZ - L.rHero * 0.72],
            [heroOffsetX + 0.095 * S, L.yBase + L.heroH * 1.30, heroOffsetZ - L.rHero * 0.84],
            [heroOffsetX + 0.132 * S, L.yBase + L.heroH * 1.24, heroOffsetZ - L.rHero * 0.68]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.011 * S, 0.0085 * S, 0.0065 * S, 0.0045 * S], 12, 8);
        animGroup.add(markNamedPart(makeMesh('blueberry_sprig_stem', stemGeo, matStem)));
        stemGeo.dispose();

        const leafSpecs = [
            { name: 'blueberry_leaf_main', pos: [heroOffsetX + 0.068 * S, L.yBase + L.heroH * 1.24, heroOffsetZ - L.rHero * 0.78], rot: [-0.52, 0.65, -0.38], w: 0.072 * S, h: 0.125 * S },
            { name: 'blueberry_leaf_side', pos: [heroOffsetX + 0.096 * S, L.yBase + L.heroH * 1.25, heroOffsetZ - L.rHero * 0.66], rot: [-0.68, -0.58, 0.42], w: 0.058 * S, h: 0.102 * S },
            { name: 'blueberry_leaf_accent', pos: [heroOffsetX + 0.034 * S, L.yBase + L.heroH * 1.04, heroOffsetZ - L.rHero * 0.66], rot: [-0.42, 2.35, -0.26], w: 0.050 * S, h: 0.088 * S }
        ];
        for (const lf of leafSpecs) {
            const leafGrp = new THREE.Group();
            leafGrp.name = `${lf.name}_grp`;
            leafGrp.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            leafGrp.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);

            const bladeGeo = makeCurvedPatch(lf.w, lf.h, 0.007 * S, 0.36, 0.28, { segX: 6, segY: 8, oval: 0.92 });
            const blade = makeMesh(lf.name, bladeGeo, matLeaf);
            blade.position.set(0, lf.h * 0.42, 0);
            leafGrp.add(blade);
            bladeGeo.dispose();

            const veinGeo = makeTaperedTube(
                [[0, -0.004 * S, 0.003 * S], [0, lf.h * 0.44, 0.004 * S], [0, lf.h * 0.80, -0.002 * S]],
                [0.0042 * S, 0.0030 * S, 0.0014 * S],
                6,
                6
            );
            leafGrp.add(makeMesh(`${lf.name}_vein`, veinGeo, matStem));
            veinGeo.dispose();

            animGroup.add(leafGrp);
        }
    } else {
        const stubPts = [
            [heroOffsetX, L.yBase + L.heroH * 0.78, heroOffsetZ - L.rHero * 0.36],
            [heroOffsetX + 0.018 * S, L.yBase + L.heroH * 1.06, heroOffsetZ - L.rHero * 0.56],
            [heroOffsetX + 0.032 * S, L.yBase + L.heroH * 1.12, heroOffsetZ - L.rHero * 0.52]
        ];
        const stubGeo = makeTaperedTube(stubPts, [0.009 * S, 0.0065 * S, 0.004 * S], 8, 6);
        animGroup.add(markNamedPart(makeMesh('blueberry_pedicel_stub', stubGeo, matStem)));
        stubGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_blueberry_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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