// Asset: marshmallow | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Plump toasted campfire marshmallow stack on a rustic graham-cracker serving coaster with optional birch skewer & glossy glaze drizzle.

export const meta = {
    id: 'marshmallow',
    name: 'Plump Toasted Marshmallow',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['marshmallow', 'food', 'sweet', 'dessert', 'campfire', 'snack', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'vanilla_toasted', options: ['vanilla_toasted', 'strawberry_pink', 'matcha_cream', 'chocolate_dip'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        puffiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.04 },
        marshmallowCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSkewerAndDrizzle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Toasted Campfire Stack',
            values: { flavor: 'vanilla_toasted', accentColor: '', puffiness: 1.0, marshmallowCount: 2, hasSkewerAndDrizzle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Berry Puff',
            values: { flavor: 'strawberry_pink', accentColor: '', puffiness: 0.84, marshmallowCount: 1, hasSkewerAndDrizzle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Triple Cocoa Tower',
            values: { flavor: 'chocolate_dip', accentColor: '', puffiness: 1.18, marshmallowCount: 3, hasSkewerAndDrizzle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Ember-Glazed Night Treat',
            values: { flavor: 'vanilla_toasted', accentColor: '#FF9E2C', puffiness: 1.06, marshmallowCount: 2, hasSkewerAndDrizzle: true, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Plated Matcha Trio',
            values: { flavor: 'matcha_cream', accentColor: '#FFF6E5', puffiness: 0.92, marshmallowCount: 3, hasSkewerAndDrizzle: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['smores_campfire_sandwich', 'hot_cocoa_mug', 'camp_fire_pit', 'caramel_wafer_cookie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['vanilla_toasted', 'strawberry_pink', 'matcha_cream', 'chocolate_dip'], 'vanilla_toasted');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const puffiness = clamp(options.puffiness, 0.80, 1.20, 1.0);
    const marshmallowCount = clampInt(options.marshmallowCount, 1, 3, 2);
    const hasSkewerAndDrizzle = options.hasSkewerAndDrizzle !== undefined ? Boolean(options.hasSkewerAndDrizzle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, puffiness, marshmallowCount, hasSkewerAndDrizzle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'uncommon'
    });

    const PALETTES = {
        vanilla_toasted: {
            marsh: '#FFF7EB',
            marshLight: '#FFFFFF',
            toast: '#C97B3A',
            glaze: '#4E2A1E',
            ember: '#FF9E2C',
            napkin: '#D9534F',
            berry: '#D63E56',
            leaf: '#4A9352'
        },
        strawberry_pink: {
            marsh: '#FFD8E2',
            marshLight: '#FFF0F4',
            toast: '#D9896C',
            glaze: '#C93B63',
            ember: '#FF7096',
            napkin: '#F2C97D',
            berry: '#B8294B',
            leaf: '#4E9A59'
        },
        matcha_cream: {
            marsh: '#DCE8C5',
            marshLight: '#F4F8EA',
            toast: '#B8894A',
            glaze: '#5C8A47',
            ember: '#A8E05F',
            napkin: '#E2C285',
            berry: '#C93B4B',
            leaf: '#3B7A4A'
        },
        chocolate_dip: {
            marsh: '#F7E7D4',
            marshLight: '#FFF6EB',
            toast: '#8F4D26',
            glaze: '#3B1F16',
            ember: '#FF9E2C',
            napkin: '#2F6FD6',
            berry: '#D48A3B',
            leaf: '#4A8C56'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.vanilla_toasted;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const emberHex = resolveHex(accentColor, pal.ember);

    const coasterH = 0.028 * S;
    const grahamH = 0.020 * S;
    const grahamTopY = coasterH + grahamH - 0.004 * S;
    const marshH = 0.088 * S;
    const marshStepY = marshH - 0.010 * S;
    const stackBaseY = grahamTopY - 0.006 * S;
    const stackTopY = stackBaseY + (marshmallowCount - 1) * marshStepY + marshH;

    const L = strictLayout({
        S,
        rCoaster: 0.185 * S,
        coasterH,
        coasterTopY: coasterH,
        grahamW: 0.155 * S,
        grahamH,
        grahamTopY,
        rMarsh: 0.068 * puffiness * S,
        marshH,
        marshStepY,
        stackBaseY,
        stackTopY,
        centerY: (stackBaseY + stackTopY) * 0.52,
        rSkewer: 0.0065 * S,
        rBerry: 0.014 * S,
        rCrumb: 0.009 * S,
        rBlister: 0.012 * S
    });

    const matWood = makeMat('mat_marsh_coaster', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matSkewer = makeMat('mat_marsh_skewer', 'wood_natural', {
        color: '#D8B482', roughness: 0.72, metalness: 0.0, microKind: 'wood'
    });
    const matGraham = makeMat('mat_marsh_graham', 'secondary_trim', {
        color: '#C78D4E', roughness: 0.82, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matNapkin = makeMat('mat_marsh_napkin', 'cloth_accent', {
        color: pal.napkin, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_marsh_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matMarsh = makeMat('mat_marsh_body', 'organic_skin', {
        color: pal.marsh, roughness: 0.76, metalness: 0.0, aoMode: 'warm'
    });
    const matMarshLight = makeMat('mat_marsh_puff', 'organic_skin', {
        color: pal.marshLight, roughness: 0.80, metalness: 0.0, aoMode: 'warm'
    });
    const matToast = makeMat('mat_marsh_toast', 'secondary_trim', {
        color: pal.toast, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_marsh_glaze', 'primary_surface', {
        color: glazeHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matBerry = makeMat('mat_marsh_berry', 'primary_surface', {
        color: pal.berry, roughness: 0.18, metalness: 0.05, clearcoat: 0.70, clearcoatRoughness: 0.16
    });
    const matLeaf = makeMat('mat_marsh_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matEmber = makeMat('mat_marsh_ember', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.10,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_marsh_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2C285';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMP', cx, cy - h * 0.10, w * 0.62);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('SWEET', cx, cy + h * 0.13, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.vanilla_toasted;
        const gHex = rHex(applied.accentColor, p.glaze);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_marsh_body) matByName.mat_marsh_body.color.set(p.marsh);
        if (matByName.mat_marsh_puff) matByName.mat_marsh_puff.color.set(p.marshLight);
        if (matByName.mat_marsh_toast) matByName.mat_marsh_toast.color.set(p.toast);
        if (matByName.mat_marsh_glaze) matByName.mat_marsh_glaze.color.set(gHex);
        if (matByName.mat_marsh_napkin) matByName.mat_marsh_napkin.color.set(p.napkin);
        if (matByName.mat_marsh_berry) matByName.mat_marsh_berry.color.set(p.berry);
        if (matByName.mat_marsh_leaf) matByName.mat_marsh_leaf.color.set(p.leaf);
        if (matByName.mat_marsh_ember) {
            matByName.mat_marsh_ember.color.set(eHex);
            setDayEmissive(matByName.mat_marsh_ember, eHex, 0.10);
            setNightEmissive(matByName.mat_marsh_ember, eHex, 1.25);
        }
    });

    const evalMarshR = (u) => {
        const clamped = Math.max(0, Math.min(1, u));
        const bell = Math.sin(clamped * Math.PI);
        const pillow = Math.pow(Math.max(0.001, bell), 0.32);
        return L.rMarsh * (0.86 + 0.16 * pillow);
    };

    // 1. Rustic Wooden Coaster Plinth + Brass Rim + Folded Napkin + Stamp Decal
    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoaster * 0.90, 0],
        [L.rCoaster, L.coasterH * 0.35],
        [L.rCoaster, L.coasterH * 0.85],
        [L.rCoaster * 0.96, L.coasterH],
        [0, L.coasterH]
    ], 24));
    const coasterMesh = markNamedPart(makeMesh('coaster_wood_plinth', coasterGeo, matWood));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const brassRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoaster - 0.002 * S, L.coasterH * 0.42],
        [L.rCoaster + 0.005 * S, L.coasterH * 0.46],
        [L.rCoaster + 0.005 * S, L.coasterH * 0.72],
        [L.rCoaster - 0.002 * S, L.coasterH * 0.76]
    ], 24));
    animGroup.add(makeMesh('coaster_brass_rim', brassRimGeo, matBrass));
    brassRimGeo.dispose();

    const napkinGeo = makeRoundedBox(0.14 * S, 0.010 * S, 0.12 * S, 0.004 * S, 2, 2.4);
    const napkinMesh = markNamedPart(makeMesh('coaster_napkin_fold', napkinGeo, matNapkin));
    napkinMesh.position.set(-0.048 * S, L.coasterTopY + 0.002 * S, -0.042 * S);
    napkinMesh.rotation.set(0.015, 0.42, -0.02);
    animGroup.add(napkinMesh);
    napkinGeo.dispose();

    mountSurfaceDecal('coaster_stamp_decal', coasterMesh, matStampDecal, [0.046 * S, 0.046 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0.106 * S, -0.104 * S]
    });

    // 2. Graham Cracker Bed + Docking Dimples + Crispy Crumbs
    const grahamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grahamW, L.grahamH, L.grahamW, 0.007 * S, 2, 2.3));
    const grahamMesh = markNamedPart(makeMesh('graham_biscuit_base', grahamGeo, matGraham));
    grahamMesh.position.set(0, L.coasterTopY + L.grahamH * 0.5 - 0.004 * S, 0);
    grahamMesh.rotation.y = 0.24;
    animGroup.add(grahamMesh);
    grahamGeo.dispose();

    const dimpleGeo = makeSmoothBlob(0.006 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.45, seed: 11 });
    const dimpleOffsets = [
        [-0.048, -0.048], [0.048, -0.048], [-0.048, 0.048], [0.048, 0.048]
    ];
    for (let i = 0; i < dimpleOffsets.length; i++) {
        const [dx, dz] = dimpleOffsets[i];
        const rx = dx * Math.cos(0.24) + dz * Math.sin(0.24);
        const rz = -dx * Math.sin(0.24) + dz * Math.cos(0.24);
        const dimp = makeMesh(`graham_dimple_${i + 1}`, dimpleGeo, matToast);
        dimp.position.set(rx * S, L.grahamTopY + 0.001 * S, rz * S);
        animGroup.add(dimp);
    }
    dimpleGeo.dispose();

    const crumbSpecs = [
        [0.108, 0.025, 1.05, 21],
        [-0.112, 0.062, 0.90, 29],
        [-0.095, -0.105, 1.12, 37],
        [0.045, -0.122, 0.85, 43]
    ];
    for (let i = 0; i < crumbSpecs.length; i++) {
        const [cx, cz, cScale, cSeed] = crumbSpecs[i];
        const crumbGeo = makeSmoothBlob(L.rCrumb * cScale, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, scaleY: 0.58, seed: cSeed });
        const crumbMesh = makeMesh(`graham_crumb_${i + 1}`, crumbGeo, matGraham);
        crumbMesh.position.set(cx * S, L.coasterTopY + L.rCrumb * 0.34, cz * S);
        crumbMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        animGroup.add(crumbMesh);
        crumbGeo.dispose();
    }

    // 3. Plump Marshmallow Stack (1..3) with Squish Cushion & Toasted Caramel Caps
    const marshProfilePairs = [
        [0, 0],
        [L.rMarsh * 0.72, 0.001 * S],
        [L.rMarsh * 0.94, L.marshH * 0.14],
        [L.rMarsh * 1.02, L.marshH * 0.36],
        [L.rMarsh * 1.03, L.marshH * 0.55],
        [L.rMarsh * 0.98, L.marshH * 0.78],
        [L.rMarsh * 0.86, L.marshH * 0.93],
        [L.rMarsh * 0.62, L.marshH * 0.99],
        [0, L.marshH * 0.96]
    ];
    const marshGeo = makeLatheProfile(marshProfilePairs, 22);
    const puffGeo = makeLatheProfile([
        [0, 0],
        [L.rMarsh * 0.92, 0.003 * S],
        [L.rMarsh * 1.04, 0.011 * S],
        [L.rMarsh * 0.90, 0.019 * S],
        [0, 0.016 * S]
    ], 18);

    const stackCenters = [];
    for (let i = 0; i < marshmallowCount; i++) {
        const y0 = L.stackBaseY + i * L.marshStepY;
        const offX = i === 0 ? 0 : (i % 2 === 1 ? 0.007 : -0.006) * S;
        const offZ = i === 0 ? 0 : (i % 2 === 1 ? -0.005 : 0.006) * S;
        const tiltX = (rand() - 0.5) * 0.075;
        const tiltZ = (rand() - 0.5) * 0.075;
        const tierScale = 1.0 - i * 0.04;

        stackCenters.push({ x: offX, y: y0, z: offZ, scale: tierScale });

        const bodyMesh = markNamedPart(makeMesh(`marshmallow_body_${i + 1}`, marshGeo, matMarsh));
        bodyMesh.position.set(offX, y0, offZ);
        bodyMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        bodyMesh.scale.set(tierScale, 1.0, tierScale);
        animGroup.add(bodyMesh);

        const puffMesh = makeMesh(`marshmallow_powder_puff_${i + 1}`, puffGeo, matMarshLight);
        puffMesh.position.set(offX, y0 - 0.002 * S, offZ);
        puffMesh.scale.set(tierScale * 0.98, 1.0, tierScale * 0.98);
        animGroup.add(puffMesh);

        const toastCapGeo = makeSmoothBlob(L.rMarsh * 0.68 * tierScale, {
            wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.36, scaleZ: 0.95, seed: 50 + i * 13
        });
        const toastCap = makeMesh(`marshmallow_toast_cap_${i + 1}`, toastCapGeo, matToast);
        const capAng = i * 2.1 + 0.4;
        toastCap.position.set(
            offX + Math.cos(capAng) * L.rMarsh * 0.24 * tierScale,
            y0 + L.marshH * 0.78,
            offZ + Math.sin(capAng) * L.rMarsh * 0.24 * tierScale
        );
        toastCap.rotation.set(0.16 * Math.sin(capAng), capAng, -0.16 * Math.cos(capAng));
        animGroup.add(toastCap);
        toastCapGeo.dispose();
    }
    marshGeo.dispose();
    puffGeo.dispose();

    const topTier = stackCenters[stackCenters.length - 1];
    const topCrownY = topTier.y + L.marshH * 0.95;

    // Top whipped-marshmallow swirl & localized toasted ember blisters
    const swirlGeo = makeLatheProfile([
        [0, 0],
        [L.rMarsh * 0.44 * topTier.scale, 0.002 * S],
        [L.rMarsh * 0.34 * topTier.scale, 0.014 * S],
        [L.rMarsh * 0.16 * topTier.scale, 0.025 * S],
        [0, 0.032 * S]
    ], 16);
    const swirlMesh = markNamedPart(makeMesh('marshmallow_top_swirl', swirlGeo, matMarshLight));
    swirlMesh.position.set(topTier.x, topCrownY - 0.006 * S, topTier.z);
    animGroup.add(swirlMesh);
    swirlGeo.dispose();

    const blisterCoords = [
        [0.42, 0.34, 1.0, 61],
        [-0.36, -0.38, 0.86, 73]
    ];
    for (let i = 0; i < blisterCoords.length; i++) {
        const [bx, bz, bScale, bSeed] = blisterCoords[i];
        const bGeo = makeSmoothBlob(L.rBlister * bScale, { wSeg: 10, hSeg: 8, amp: 0.16, scaleY: 0.55, seed: bSeed });
        const bMesh = makeMesh(`toast_blister_${i + 1}`, bGeo, matEmber);
        bMesh.position.set(
            topTier.x + bx * L.rMarsh * topTier.scale,
            topCrownY - 0.007 * S,
            topTier.z + bz * L.rMarsh * topTier.scale
        );
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 4. Always-Present Cozy S'mores Garnish: Chocolate Square Wedge + Berries + Mint Leaves
    const chocWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.056 * S, 0.004 * S, 2, 2.2));
    const chocWedge = markNamedPart(makeMesh('choc_square_wedge', chocWedgeGeo, matGlaze));
    chocWedge.position.set(0.058 * S, L.grahamTopY + 0.024 * S, 0.048 * S);
    chocWedge.rotation.set(0.46, 0.52, -0.44);
    animGroup.add(chocWedge);
    chocWedgeGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4));
    for (let i = 0; i < 2; i++) {
        const pip = makeMesh(`choc_pip_${i + 1}`, pipGeo, matGlaze);
        pip.position.set((i === 0 ? -0.015 : 0.015) * S, 0.008 * S, 0);
        chocWedge.add(pip);
    }
    pipGeo.dispose();

    const berryPositions = [
        [-0.066, 0.056, 1.0, 81],
        [-0.042, 0.072, 0.82, 89]
    ];
    for (let i = 0; i < berryPositions.length; i++) {
        const [bx, bz, bSc, bSd] = berryPositions[i];
        const berGeo = makeSmoothBlob(L.rBerry * bSc, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.90, seed: bSd });
        const berMesh = makeMesh(`berry_garnish_${i + 1}`, berGeo, matBerry);
        berMesh.position.set(bx * S, L.grahamTopY + L.rBerry * 0.65 * bSc, bz * S);
        animGroup.add(berMesh);
        berGeo.dispose();
    }

    const leafGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.24, scaleZ: 0.72, seed: 97 });
    const leafSpecs = [
        [-0.072, 0.036, 0.26, 0.55, 0.34],
        [0.064, -0.058, -0.22, -0.82, -0.28]
    ];
    for (let i = 0; i < leafSpecs.length; i++) {
        const [lx, lz, rx, ry, rz] = leafSpecs[i];
        const leafMesh = makeMesh(`garnish_leaf_${i + 1}`, leafGeo, matLeaf);
        leafMesh.position.set(lx * S, L.grahamTopY + 0.010 * S, lz * S);
        leafMesh.rotation.set(rx, ry, rz);
        animGroup.add(leafMesh);
    }
    leafGeo.dispose();

    // 5. Optional Structure: Birch Roasting Skewer + Twine Wrap + Glossy Glaze Drizzle + Sprinkles
    if (hasSkewerAndDrizzle) {
        const skBot = [-0.034 * S, L.coasterTopY + 0.004 * S, -0.018 * S];
        const skMid = [topTier.x + 0.014 * S, topCrownY + 0.020 * S, topTier.z + 0.008 * S];
        const skTop = [topTier.x + 0.058 * S, topCrownY + 0.138 * S, topTier.z + 0.028 * S];
        const skewerGeo = makeTaperedTube(
            [skBot, skMid, skTop],
            [L.rSkewer * 1.15, L.rSkewer * 0.95, L.rSkewer * 0.28],
            12,
            10
        );
        animGroup.add(markNamedPart(makeMesh('roasting_skewer_shaft', skewerGeo, matSkewer)));
        skewerGeo.dispose();

        const dirX = skTop[0] - skBot[0];
        const dirY = skTop[1] - skBot[1];
        const dirZ = skTop[2] - skBot[2];
        const skLen = Math.hypot(dirX, dirY, dirZ) || 1;
        const ux = dirX / skLen;
        const uy = dirY / skLen;
        const uz = dirZ / skLen;

        const ferrStart = 0.72;
        const ferrEnd = 0.79;
        const ferruleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            [
                [skBot[0] + dirX * ferrStart, skBot[1] + dirY * ferrStart, skBot[2] + dirZ * ferrStart],
                [skBot[0] + dirX * ferrEnd, skBot[1] + dirY * ferrEnd, skBot[2] + dirZ * ferrEnd]
            ],
            [L.rSkewer * 1.38, L.rSkewer * 1.32],
            6,
            10
        ));
        animGroup.add(makeMesh('skewer_brass_ferrule', ferruleGeo, matBrass));
        ferruleGeo.dispose();

        const twinePts = [];
        const perp1X = -uz;
        const perp1Z = ux;
        const p1Len = Math.hypot(perp1X, perp1Z) || 1;
        const n1x = perp1X / p1Len;
        const n1z = perp1Z / p1Len;
        const n2x = -uy * n1z;
        const n2y = uz * n1x - ux * n1z;
        const n2z = uy * n1x;
        for (let k = 0; k <= 16; k++) {
            const frac = k / 16;
            const tPos = 0.79 + frac * 0.11;
            const ang = frac * Math.PI * 6;
            const rWrap = L.rSkewer * 1.24;
            const bx = skBot[0] + dirX * tPos;
            const by = skBot[1] + dirY * tPos;
            const bz = skBot[2] + dirZ * tPos;
            twinePts.push([
                bx + (Math.cos(ang) * n1x + Math.sin(ang) * n2x) * rWrap,
                by + Math.sin(ang) * n2y * rWrap,
                bz + (Math.cos(ang) * n1z + Math.sin(ang) * n2z) * rWrap
            ]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0028 * S, 18, 6);
        animGroup.add(makeMesh('skewer_twine_wrap', twineGeo, matNapkin));
        twineGeo.dispose();

        const glazeCapGeo = makeSmoothBlob(L.rMarsh * 0.84 * topTier.scale, {
            wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.8, scaleX: 1.02, scaleY: 0.24, scaleZ: 1.02, seed: 109
        });
        const glazeCap = markNamedPart(makeMesh('chocolate_drizzle_cap', glazeCapGeo, matGlaze));
        glazeCap.position.set(topTier.x, topCrownY - 0.003 * S, topTier.z);
        animGroup.add(glazeCap);
        glazeCapGeo.dispose();

        const dripAngles = [0.35, 1.85, 3.30, 4.95];
        const dripLens = [0.58, 0.44, 0.64, 0.48];
        for (let i = 0; i < dripAngles.length; i++) {
            const ang = dripAngles[i];
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const dripPts = [];
            for (let k = 0; k <= 5; k++) {
                const f = k / 5;
                const uH = 0.94 - f * dripLens[i];
                const rSurf = evalMarshR(uH) * topTier.scale - 0.002 * S;
                dripPts.push([
                    topTier.x + ca * rSurf,
                    topTier.y + uH * L.marshH,
                    topTier.z + sa * rSurf
                ]);
            }
            const dripGeo = makeTaperedTube(dripPts, [0.0085 * S, 0.0068 * S, 0.0095 * S], 10, 8);
            animGroup.add(makeMesh(`drizzle_drip_${i + 1}`, dripGeo, matGlaze));
            dripGeo.dispose();
        }

        const sprinkleGeo = makeRoundedBox(0.015 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.4);
        const sprinkleData = [
            [0.024, 0.014, 0.4, matBrass],
            [-0.026, 0.018, 1.2, matMarshLight],
            [0.012, -0.026, 2.1, matBerry],
            [-0.022, -0.016, 0.8, matBrass],
            [0.032, -0.008, 1.7, matMarshLight]
        ];
        for (let i = 0; i < sprinkleData.length; i++) {
            const [sx, sz, sYaw, sMat] = sprinkleData[i];
            const spMesh = makeMesh(`sugar_sprinkle_${i + 1}`, sprinkleGeo, sMat);
            spMesh.position.set(topTier.x + sx * S * topTier.scale, topCrownY + 0.007 * S, topTier.z + sz * S * topTier.scale);
            spMesh.rotation.set((rand() - 0.5) * 0.25, sYaw, (rand() - 0.5) * 0.25);
            animGroup.add(spMesh);
        }
        sprinkleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_marshmallow_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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