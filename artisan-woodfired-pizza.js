// Asset: artisan_woodfired_pizza | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'artisan_woodfired_pizza',
    name: 'Artisan Woodfired Pizza',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pizza', 'food', 'culinary', 'italian', 'woodfired', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'pepperoni', options: ['pepperoni', 'margherita', 'supreme'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crustThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasServingPeel: { type: 'boolean', group: 'structure', default: true },
        hasPulledSlice: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Woodfired Pepperoni',
            values: { flavor: 'pepperoni', accentColor: '', crustThickness: 1.0, hasServingPeel: true, hasPulledSlice: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Personal Margherita Pie',
            values: { flavor: 'margherita', accentColor: '', crustThickness: 0.8, hasServingPeel: false, hasPulledSlice: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Feast Supreme',
            values: { flavor: 'supreme', accentColor: '', crustThickness: 1.3, hasServingPeel: true, hasPulledSlice: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Fresh Out of the Hearth',
            values: { flavor: 'pepperoni', accentColor: '#FF9E2C', crustThickness: 1.05, hasServingPeel: true, hasPulledSlice: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Whole Artisan Margherita',
            values: { flavor: 'margherita', accentColor: '#3B8C5A', crustThickness: 1.15, hasServingPeel: true, hasPulledSlice: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['artisan_ramen_bowl', 'glazed_berry_donut', 'wooden_bakery_crate', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['pepperoni', 'margherita', 'supreme'], 'pepperoni');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crustThickness = clamp(options.crustThickness, 0.75, 1.35, 1.0);
    const hasServingPeel = options.hasServingPeel !== undefined ? Boolean(options.hasServingPeel) : true;
    const hasPulledSlice = options.hasPulledSlice !== undefined ? Boolean(options.hasPulledSlice) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, crustThickness, hasServingPeel, hasPulledSlice, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        pepperoni: {
            crust: '#D99B52', char: '#4A2B18', sauce: '#C93026', cheese: '#FFF0C2',
            topPrimary: '#A82620', topHerb: '#3B8C4A', topSecondary: '#26292E', glow: '#FF9E2C'
        },
        margherita: {
            crust: '#DDA35C', char: '#52301C', sauce: '#D6382C', cheese: '#FFF6DE',
            topPrimary: '#FCF8EE', topHerb: '#2F8B46', topSecondary: '#D93B32', glow: '#FFAD3B'
        },
        supreme: {
            crust: '#D19149', char: '#442614', sauce: '#BD2C24', cheese: '#FFE9B2',
            topPrimary: '#9E241E', topHerb: '#3B9448', topSecondary: '#24272C', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.pepperoni;
    const glowHex = resolveHex(accentColor, pal.glow);

    const peelH = hasServingPeel ? 0.020 * S : 0;
    const parchmentH = hasServingPeel ? 0.004 * S : 0;
    const doughBaseY = peelH + parchmentH;
    const doughH = 0.015 * S;
    const sauceH = 0.008 * S;
    const cheeseH = 0.009 * S;

    const L = strictLayout({
        S,
        crustThickness,
        hasServingPeel,
        hasPulledSlice,
        nightMode,
        rPeel: 0.215 * S,
        peelH,
        handleLen: 0.145 * S,
        handleW: 0.062 * S,
        rParchment: 0.194 * S,
        parchmentH,
        rPizza: 0.184 * S,
        rSauce: 0.156 * S,
        rCheese: 0.146 * S,
        rCrustRing: 0.168 * S,
        rCrustTube: 0.022 * S * crustThickness,
        doughBaseY,
        doughH,
        sauceBaseY: doughBaseY + doughH - 0.002 * S,
        sauceH,
        cheeseBaseY: doughBaseY + doughH + sauceH - 0.002 * S,
        cheeseH,
        toppingY: doughBaseY + doughH + sauceH + cheeseH - 0.002 * S,
        sliceHalfAng: Math.PI / 8,
        rPep: 0.024 * S,
        rOlive: 0.013 * S
    });

    const matCrust = makeMat('mat_pizza_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.82, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matChar = makeMat('mat_crust_char', 'organic_skin', {
        color: pal.char, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_pizza_sauce', 'primary_surface', {
        color: pal.sauce, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_pizza_cheese', 'secondary_trim', {
        color: pal.cheese, roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matTopPrimary = makeMat('mat_topping_primary', 'cloth_accent', {
        color: pal.topPrimary, roughness: flavor === 'margherita' ? 0.22 : 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matTopHerb = makeMat('mat_topping_herb', 'organic_skin', {
        color: pal.topHerb, roughness: 0.32, metalness: 0.02, aoMode: 'warm'
    });
    const matTopSecondary = makeMat('mat_topping_secondary', 'stone_mineral', {
        color: pal.topSecondary, roughness: 0.20, metalness: 0.04, aoMode: 'warm'
    });
    const matMushroom = makeMat('mat_topping_mushroom', 'organic_skin', {
        color: '#C7B097', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matPeelWood = makeMat('mat_peel_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matParchment = makeMat('mat_parchment', 'cloth_accent', {
        color: '#F5EBD6', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_peel_cord', 'wood_natural', {
        color: '#5A3A22', roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_peel_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHearthGlow = makeMat('mat_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPeelDecal = makeCanvasDecal('mat_peel_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#5C391D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C58E';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5E6C8';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FORNO', cx, cy - h * 0.09, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('WOODFIRED', cx, cy + h * 0.13, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.74, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.pepperoni;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pizza_crust) matByName.mat_pizza_crust.color.set(p.crust);
        if (matByName.mat_crust_char) matByName.mat_crust_char.color.set(p.char);
        if (matByName.mat_pizza_sauce) matByName.mat_pizza_sauce.color.set(p.sauce);
        if (matByName.mat_pizza_cheese) matByName.mat_pizza_cheese.color.set(p.cheese);
        if (matByName.mat_topping_primary) {
            matByName.mat_topping_primary.color.set(p.topPrimary);
            matByName.mat_topping_primary.roughness = applied.flavor === 'margherita' ? 0.22 : 0.34;
        }
        if (matByName.mat_topping_herb) matByName.mat_topping_herb.color.set(p.topHerb);
        if (matByName.mat_topping_secondary) matByName.mat_topping_secondary.color.set(p.topSecondary);
        if (matByName.mat_hearth_glow) {
            matByName.mat_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_hearth_glow, g, 0.12);
            setNightEmissive(matByName.mat_hearth_glow, g, 1.35);
        }
    });

    const alignExtrudeBottomAndFront = (geo, targetBottomY, ensureFrontPositiveZ = false) => {
        geo.computeBoundingBox();
        if (ensureFrontPositiveZ) {
            const cz = (geo.boundingBox.min.z + geo.boundingBox.max.z) * 0.5;
            if (cz < 0) {
                geo.rotateY(Math.PI);
                geo.computeBoundingBox();
            }
        }
        const dy = targetBottomY - geo.boundingBox.min.y;
        if (Math.abs(dy) > 1e-6) geo.translate(0, dy, 0);
        return geo;
    };

    const makeWedgePoints = (rBase, aStart, aEnd, steps, wavyAmp = 0, includeCenter = true) => {
        const pts = [];
        if (includeCenter) pts.push([0, 0]);
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const a = aStart + (aEnd - aStart) * u;
            const wave = wavyAmp > 0 ? Math.sin(a * 9.0 + 0.6) * wavyAmp + Math.cos(a * 5.0) * (wavyAmp * 0.55) : 0;
            const r = rBase + wave;
            pts.push([Math.sin(a) * r, -Math.cos(a) * r]);
        }
        return pts;
    };

    if (L.hasServingPeel) {
        const peelDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPeel * 0.90, 0], [L.rPeel, L.peelH * 0.35],
            [L.rPeel, L.peelH * 0.80], [L.rPeel * 0.95, L.peelH], [0, L.peelH]
        ], 26));
        const peelDisk = markNamedPart(makeMesh('pizza_serving_peel', peelDiskGeo, matPeelWood));
        animGroup.add(peelDisk);
        peelDiskGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW, L.peelH * 0.92, L.handleLen, 0.006 * S, 2, 2.4));
        const handleMesh = markNamedPart(makeMesh('peel_wood_handle', handleGeo, matPeelWood));
        handleMesh.position.set(0, L.peelH * 0.50, -(L.rPeel + L.handleLen * 0.40));
        animGroup.add(handleMesh);
        handleGeo.dispose();

        mountSurfaceDecal('peel_brand_emblem', handleMesh, matPeelDecal, [L.handleW * 0.62, L.handleW * 0.62], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.018 * S], parent: animGroup
        });

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.007 * S, 0], [0.014 * S, 0], [0.014 * S, L.peelH * 1.06], [0.007 * S, L.peelH * 1.06]
        ], 12));
        const grommet = makeMesh('peel_brass_grommet', grommetGeo, matBrass);
        grommet.position.set(0, 0.001 * S, -(L.rPeel + L.handleLen * 0.72));
        animGroup.add(grommet);
        grommetGeo.dispose();

        const cordZ0 = -(L.rPeel + L.handleLen * 0.74);
        const cordPts = [
            [0, L.peelH * 0.52, cordZ0],
            [0.016 * S, L.peelH * 0.42, cordZ0 - 0.024 * S],
            [0.012 * S, L.peelH * 0.34, cordZ0 - 0.048 * S],
            [0, L.peelH * 0.30, cordZ0 - 0.056 * S],
            [-0.012 * S, L.peelH * 0.34, cordZ0 - 0.048 * S],
            [-0.016 * S, L.peelH * 0.42, cordZ0 - 0.024 * S],
            [0, L.peelH * 0.52, cordZ0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 14, 6, { closed: true });
        animGroup.add(makeMesh('peel_hanging_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const badgeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0.009 * S, 0.009 * S], [0, 0.009 * S]
        ], 12));
        const badgeBezel = makeMesh('peel_hearth_bezel', badgeBezelGeo, matBrass);
        badgeBezel.position.set(0, L.peelH * 0.94, -(L.rPeel + 0.016 * S));
        animGroup.add(badgeBezel);
        badgeBezelGeo.dispose();

        const badgeGemGeo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.55, seed: 11 });
        const badgeGem = markNamedPart(makeMesh('peel_hearth_indicator', badgeGemGeo, matHearthGlow, false));
        badgeGem.position.set(0, L.peelH * 0.94 + 0.007 * S, -(L.rPeel + 0.016 * S));
        animGroup.add(badgeGem);
        badgeGemGeo.dispose();

        const parchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.peelH], [L.rParchment, L.peelH], [L.rParchment * 0.99, L.peelH + L.parchmentH], [0, L.peelH + L.parchmentH]
        ], 26));
        animGroup.add(makeMesh('pizza_parchment_liner', parchGeo, matParchment));
        parchGeo.dispose();
    }

    const addToppingUnit = (parent, idx, x, z, yBase, kind) => {
        const tiltX = (rand() - 0.5) * 0.11;
        const tiltZ = (rand() - 0.5) * 0.11;
        const yaw = rand() * Math.PI * 2;
        if (kind === 'pepperoni') {
            const pepGeo = makeLatheProfile([
                [0, 0], [L.rPep * 0.92, 0], [L.rPep, 0.0045 * S],
                [L.rPep * 0.88, 0.0075 * S], [L.rPep * 0.65, 0.0052 * S], [0, 0.0048 * S]
            ], 12);
            const m = makeMesh(`pizza_pepperoni_${idx}`, pepGeo, matTopPrimary);
            m.position.set(x, yBase - 0.0015 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            pepGeo.dispose();
        } else if (kind === 'mozzarella') {
            const mozGeo = makeSmoothBlob(L.rPep * 0.92, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.08, scaleY: 0.46, scaleZ: 0.96, seed: 20 + idx });
            const m = makeMesh(`pizza_mozzarella_${idx}`, mozGeo, matTopPrimary);
            m.position.set(x, yBase + 0.003 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            mozGeo.dispose();
        } else if (kind === 'basil') {
            const leafGeo = makeCurvedPatch(0.032 * S, 0.044 * S, 0.0035 * S, 0.28, 0.18, { segX: 4, segY: 4, oval: 0.88 });
            const m = makeMesh(`pizza_basil_leaf_${idx}`, leafGeo, matTopHerb);
            m.position.set(x, yBase + 0.006 * S, z);
            m.rotation.set(-Math.PI * 0.44 + tiltX, yaw, tiltZ);
            parent.add(m);
            leafGeo.dispose();
        } else if (kind === 'olive') {
            const olGeo = makeLatheProfile([
                [L.rOlive * 0.42, 0], [L.rOlive, 0], [L.rOlive, 0.0055 * S], [L.rOlive * 0.42, 0.0055 * S]
            ], 10);
            const m = makeMesh(`pizza_olive_ring_${idx}`, olGeo, matTopSecondary);
            m.position.set(x, yBase - 0.001 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            olGeo.dispose();
        } else if (kind === 'tomato') {
            const tomGeo = makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.017 * S, 0.006 * S], [0.012 * S, 0.012 * S], [0, 0.014 * S]
            ], 10);
            const m = makeMesh(`pizza_cherry_tomato_${idx}`, tomGeo, matTopSecondary);
            m.position.set(x, yBase - 0.001 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            tomGeo.dispose();
        } else if (kind === 'mushroom') {
            const mushGeo = makeSmoothBlob(0.016 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.92, seed: 60 + idx });
            const m = makeMesh(`pizza_mushroom_${idx}`, mushGeo, matMushroom);
            m.position.set(x, yBase + 0.0025 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            mushGeo.dispose();
        } else if (kind === 'pepper') {
            const pPts = [
                [-0.018 * S, 0, -0.006 * S],
                [-0.006 * S, 0.002 * S, 0.006 * S],
                [0.008 * S, 0.002 * S, 0.005 * S],
                [0.019 * S, 0, -0.005 * S]
            ];
            const pepStripGeo = makeTaperedTube(pPts, 0.0042 * S, 8, 6, { profile: 'strap' });
            const m = makeMesh(`pizza_bell_pepper_${idx}`, pepStripGeo, matTopHerb);
            m.position.set(x, yBase + 0.002 * S, z);
            m.rotation.set(tiltX, yaw, tiltZ);
            parent.add(m);
            pepStripGeo.dispose();
        }
    };

    const buildCrustBlisters = (parent, angles, prefix) => {
        angles.forEach((a, idx) => {
            const bGeo = makeSmoothBlob(L.rCrustTube * (0.42 + (idx % 2) * 0.14), {
                wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.95, seed: 100 + idx
            });
            const m = makeMesh(`${prefix}_${idx + 1}`, bGeo, matChar);
            const r = L.rCrustRing + (rand() - 0.5) * 0.006 * S;
            m.position.set(Math.sin(a) * r, L.doughBaseY + L.rCrustTube * 1.18, Math.cos(a) * r);
            m.rotation.set(0, a, 0);
            parent.add(m);
            bGeo.dispose();
        });
    };

    if (L.hasPulledSlice) {
        const a0 = L.sliceHalfAng;
        const a1 = Math.PI * 2 - L.sliceHalfAng;

        const mainDoughGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rPizza, a0, a1, 24, 0, true), L.doughH, 0.0025 * S, { axis: 'y', bevelSegments: 1 }),
            L.doughBaseY, false
        );
        animGroup.add(markNamedPart(makeMesh('pizza_main_dough', mainDoughGeo, matCrust)));
        mainDoughGeo.dispose();

        const mainSauceGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rSauce, a0 + 0.02, a1 - 0.02, 22, 0.003 * S, true), L.sauceH, 0.002 * S, { axis: 'y', bevelSegments: 1 }),
            L.sauceBaseY, false
        );
        animGroup.add(markNamedPart(makeMesh('pizza_main_sauce', mainSauceGeo, matSauce)));
        mainSauceGeo.dispose();

        const mainCheeseGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rCheese, a0 + 0.03, a1 - 0.03, 22, 0.005 * S, true), L.cheeseH, 0.0025 * S, { axis: 'y', bevelSegments: 1 }),
            L.cheeseBaseY, false
        );
        animGroup.add(markNamedPart(makeMesh('pizza_main_cheese', mainCheeseGeo, matCheese)));
        mainCheeseGeo.dispose();

        const rimPts = [];
        const rimRadii = [];
        for (let i = 0; i <= 24; i++) {
            const u = i / 24;
            const a = a0 + (a1 - a0) * u;
            const r = L.rCrustRing + Math.sin(a * 6) * 0.003 * S;
            rimPts.push([Math.sin(a) * r, L.doughBaseY + L.rCrustTube * 0.72, Math.cos(a) * r]);
            rimRadii.push(L.rCrustTube * (0.94 + 0.12 * Math.sin(u * Math.PI * 7)));
        }
        const mainRimGeo = makeTaperedTube(rimPts, rimRadii, 26, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('pizza_main_crust_rim', mainRimGeo, matCrust)));
        mainRimGeo.dispose();

        buildCrustBlisters(animGroup, [0.95, 1.85, 2.75, 3.65, 4.55, 5.35], 'crust_blister');

        const slicePivot = mountPivotAtLocal('slice_pivot', animGroup, [0, L.doughBaseY, 0], {
            role: 'hero_slice',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-20, 15], y: [-15, 15] }
        });
        const sliceOffset = makeOffsetGroup(slicePivot, 'slice_offset', {
            rot: [-0.085, 0, 0],
            pos: [0, 0.011 * S, 0.036 * S]
        });

        const sA0 = -L.sliceHalfAng * 0.94;
        const sA1 = L.sliceHalfAng * 0.94;

        const sliceDoughGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rPizza, sA0, sA1, 8, 0, true), L.doughH, 0.0025 * S, { axis: 'y', bevelSegments: 1 }),
            0, true
        );
        sliceOffset.add(markNamedPart(makeMesh('hero_slice_dough', sliceDoughGeo, matCrust)));
        sliceDoughGeo.dispose();

        const sliceSauceGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rSauce, sA0 * 0.94, sA1 * 0.94, 8, 0.002 * S, true), L.sauceH, 0.0018 * S, { axis: 'y', bevelSegments: 1 }),
            L.doughH - 0.002 * S, true
        );
        sliceOffset.add(makeMesh('hero_slice_sauce', sliceSauceGeo, matSauce));
        sliceSauceGeo.dispose();

        const sliceCheeseGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rCheese, sA0 * 0.90, sA1 * 0.90, 8, 0.003 * S, true), L.cheeseH, 0.0022 * S, { axis: 'y', bevelSegments: 1 }),
            L.doughH + L.sauceH - 0.002 * S, true
        );
        sliceOffset.add(makeMesh('hero_slice_cheese', sliceCheeseGeo, matCheese));
        sliceCheeseGeo.dispose();

        const sRimPts = [];
        for (let i = 0; i <= 7; i++) {
            const a = sA0 + (sA1 - sA0) * (i / 7);
            sRimPts.push([Math.sin(a) * L.rCrustRing, L.rCrustTube * 0.72, Math.cos(a) * L.rCrustRing]);
        }
        const sRimGeo = makeTaperedTube(sRimPts, L.rCrustTube * 1.02, 10, 10, { capEnds: true });
        sliceOffset.add(markNamedPart(makeMesh('hero_slice_crust', sRimGeo, matCrust)));
        sRimGeo.dispose();

        const sliceLocalTopY = L.doughH + L.sauceH + L.cheeseH - 0.002 * S;
        const primaryKind = flavor === 'margherita' ? 'mozzarella' : 'pepperoni';
        addToppingUnit(sliceOffset, 91, -0.016 * S, 0.112 * S, sliceLocalTopY, primaryKind);
        addToppingUnit(sliceOffset, 92, 0.014 * S, 0.072 * S, sliceLocalTopY, primaryKind);
        addToppingUnit(sliceOffset, 93, 0.002 * S, 0.128 * S, sliceLocalTopY, 'basil');
        if (flavor === 'supreme') {
            addToppingUnit(sliceOffset, 94, -0.022 * S, 0.088 * S, sliceLocalTopY, 'olive');
        }

        const strandSpecs = [
            { xA: -0.048 * S, zA: 0.088 * S, xB: -0.036 * S, zB: 0.124 * S, r: 0.0052 * S },
            { xA: 0.046 * S, zA: 0.090 * S, xB: 0.034 * S, zB: 0.126 * S, r: 0.0048 * S },
            { xA: -0.018 * S, zA: 0.028 * S, xB: -0.010 * S, zB: 0.068 * S, r: 0.0040 * S }
        ];
        strandSpecs.forEach((st, si) => {
            const yA = L.cheeseBaseY + L.cheeseH * 0.55;
            const yB = L.cheeseBaseY + L.cheeseH * 0.55 + 0.014 * S;
            const sPts = [
                [st.xA, yA, st.zA],
                [(st.xA + st.xB) * 0.5, (yA + yB) * 0.5 - 0.006 * S, (st.zA + st.zB) * 0.5],
                [st.xB, yB, st.zB]
            ];
            const sGeo = makeTaperedTube(sPts, [st.r * 1.15, st.r * 0.55, st.r * 1.1], 10, 6);
            animGroup.add(makeMesh(`cheese_pull_strand_${si + 1}`, sGeo, matCheese));
            sGeo.dispose();
        });
    } else {
        const fullDoughGeo = makeLatheProfile([
            [0, L.doughBaseY], [L.rPizza * 0.96, L.doughBaseY],
            [L.rPizza, L.doughBaseY + L.doughH * 0.55],
            [L.rPizza * 0.96, L.doughBaseY + L.doughH], [0, L.doughBaseY + L.doughH]
        ], 26);
        animGroup.add(markNamedPart(makeMesh('pizza_full_dough', fullDoughGeo, matCrust)));
        fullDoughGeo.dispose();

        const fullSauceGeo = makeLatheProfile([
            [0, L.sauceBaseY], [L.rSauce, L.sauceBaseY],
            [L.rSauce * 0.98, L.sauceBaseY + L.sauceH], [0, L.sauceBaseY + L.sauceH]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('pizza_full_sauce', fullSauceGeo, matSauce)));
        fullSauceGeo.dispose();

        const fullCheeseGeo = alignExtrudeBottomAndFront(
            makeBeveledExtrude(makeWedgePoints(L.rCheese, 0, Math.PI * 2 - 0.22, 28, 0.005 * S, false), L.cheeseH, 0.0025 * S, { axis: 'y', bevelSegments: 1 }),
            L.cheeseBaseY, false
        );
        animGroup.add(markNamedPart(makeMesh('pizza_full_cheese', fullCheeseGeo, matCheese)));
        fullCheeseGeo.dispose();

        const fullRimPts = [];
        const fullRimR = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            const r = L.rCrustRing + Math.sin(a * 6) * 0.003 * S;
            fullRimPts.push([Math.sin(a) * r, L.doughBaseY + L.rCrustTube * 0.72, Math.cos(a) * r]);
            fullRimR.push(L.rCrustTube * (0.94 + 0.11 * Math.sin(a * 5)));
        }
        const fullRimGeo = makeTaperedTube(fullRimPts, fullRimR, 30, 10, { closed: true });
        animGroup.add(markNamedPart(makeMesh('pizza_full_crust_rim', fullRimGeo, matCrust)));
        fullRimGeo.dispose();

        buildCrustBlisters(animGroup, [0.35, 1.25, 2.15, 3.05, 3.95, 4.85, 5.75], 'crust_blister');
    }

    const inCutout = (ang) => {
        if (!L.hasPulledSlice) return false;
        const norm = ((ang % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        return norm < L.sliceHalfAng * 1.18 || norm > Math.PI * 2 - L.sliceHalfAng * 1.18;
    };

    const primaryKind = flavor === 'margherita' ? 'mozzarella' : 'pepperoni';
    let topIdx = 1;
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.38;
        if (inCutout(a)) continue;
        const r = L.rCheese * 0.72;
        addToppingUnit(animGroup, topIdx++, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, primaryKind);
    }
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.78;
        if (inCutout(a)) continue;
        const r = L.rCheese * 0.34;
        addToppingUnit(animGroup, topIdx++, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, primaryKind);
    }

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.55;
        if (inCutout(a)) continue;
        const r = L.rCheese * (i % 2 === 0 ? 0.52 : 0.78);
        addToppingUnit(animGroup, i + 1, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, 'basil');
    }

    if (flavor === 'margherita') {
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.92;
            if (inCutout(a)) continue;
            const r = L.rCheese * 0.60;
            addToppingUnit(animGroup, i + 1, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, 'tomato');
        }
    } else if (flavor === 'supreme') {
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.68;
            if (inCutout(a)) continue;
            const r = L.rCheese * 0.64;
            addToppingUnit(animGroup, i + 1, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, i % 2 === 0 ? 'olive' : 'mushroom');
        }
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 1.05;
            if (inCutout(a)) continue;
            const r = L.rCheese * 0.46;
            addToppingUnit(animGroup, i + 1, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, 'pepper');
        }
    } else {
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 1.12;
            if (inCutout(a)) continue;
            const r = L.rCheese * 0.56;
            addToppingUnit(animGroup, i + 1, Math.sin(a) * r, Math.cos(a) * r, L.toppingY, 'olive');
        }
    }

    addSocket('pickup_center', animGroup, [0, L.doughBaseY + L.rCrustTube * 0.9, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pizza_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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