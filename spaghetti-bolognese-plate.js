// Asset: spaghetti_bolognese_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary vinyl-chibi pasta plate with intertwined spaghetti strands, glossy sauce, seared meatballs, and bistro fork.

export const meta = {
    id: 'spaghetti_bolognese_plate',
    name: 'Spaghetti Bolognese Plate',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['spaghetti', 'pasta', 'italian', 'food', 'meal', 'bolognese', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        sauceStyle: { type: 'select', group: 'style', default: 'marinara', options: ['marinara', 'pesto', 'alfredo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portionHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        meatballCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasForkAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bolognese',
            values: { sauceStyle: 'marinara', accentColor: '', portionHeight: 1.0, meatballCount: 3, hasForkAndGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Pesto Bowl',
            values: { sauceStyle: 'pesto', accentColor: '', portionHeight: 0.75, meatballCount: 0, hasForkAndGarnish: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Trattoria Feast',
            values: { sauceStyle: 'marinara', accentColor: '', portionHeight: 1.25, meatballCount: 5, hasForkAndGarnish: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Candlelit Bistro',
            values: { sauceStyle: 'marinara', accentColor: '#FF6B35', portionHeight: 1.05, meatballCount: 3, hasForkAndGarnish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Creamy Alfredo',
            values: { sauceStyle: 'alfredo', accentColor: '', portionHeight: 0.90, meatballCount: 2, hasForkAndGarnish: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['woodfired_margherita_pizza', 'artisan_garlic_bread_basket', 'vintage_chianti_bottle', 'tiramisu_dessert_plate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const sauceStyle = pick(options.sauceStyle, ['marinara', 'pesto', 'alfredo'], 'marinara');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portionHeight = clamp(options.portionHeight, 0.75, 1.30, 1.0);
    const meatballCount = clampInt(options.meatballCount, 0, 5, 3);
    const hasForkAndGarnish = options.hasForkAndGarnish !== undefined ? Boolean(options.hasForkAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ sauceStyle, accentColor, portionHeight, meatballCount, hasForkAndGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        marinara: { sauce: '#C82E22', rim: '#C93B4B', oil: '#FFAE42', pasta: '#F2C96B', tomato: '#E03A2B' },
        pesto: { sauce: '#4D8B31', rim: '#3B8C5A', oil: '#C8E64C', pasta: '#F4D582', tomato: '#E64B35' },
        alfredo: { sauce: '#F2E5C6', rim: '#2F6FD6', oil: '#FFD06B', pasta: '#EFC970', tomato: '#D94336' }
    };
    const pal = PALETTES[sauceStyle] || PALETTES.marinara;
    const sauceHex = resolveHex(accentColor, pal.sauce);
    const oilHex = resolveHex(accentColor, pal.oil);

    const L = strictLayout({
        S,
        rPlate: 0.220 * S,
        rFoot: 0.118 * S,
        rWell: 0.146 * S,
        plateH: 0.056 * S,
        wellFloorY: 0.018 * S,
        moundH: 0.095 * S * portionHeight,
        rMound: 0.132 * S,
        rMeatball: 0.030 * S,
        rStrand: 0.0105 * S,
        meatballCount,
        hasForkAndGarnish
    });

    const matCeramic = makeMat('mat_ceramic_plate', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.16, metalness: 0.04, aoMode: 'warm', aoBottom: 0.82, aoTop: 1.04
    });
    const matPlateRim = makeMat('mat_plate_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.22, metalness: 0.06, aoMode: 'warm'
    });
    const matPasta = makeMat('mat_pasta_noodle', 'organic_skin', {
        color: pal.pasta, roughness: 0.44, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matSauce = makeMat('mat_sauce_gloss', 'organic_skin', {
        color: sauceHex, roughness: 0.14, metalness: 0.04, aoMode: 'warm', aoBottom: 0.74, aoTop: 1.08
    });
    const matMeatball = makeMat('mat_meatball_crust', 'wood_natural', {
        color: '#6E3820', roughness: 0.78, metalness: 0.02, microKind: 'cork', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matParmesan = makeMat('mat_parmesan_crumb', 'stone_mineral', {
        color: '#FCECC9', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matBasil = makeMat('mat_basil_leaf', 'cloth_accent', {
        color: '#3E8E3E', roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_cherry_tomato', 'organic_skin', {
        color: pal.tomato, roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matFork = makeMat('mat_fork_steel', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGoldGlow = makeMat('mat_garnish_gold', 'emissive_core', {
        color: oilHex, roughness: 0.18, metalness: 0.32,
        emissive: oilHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: oilHex, dayEmissiveIntensity: 0.08,
        nightEmissive: oilHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPlateStamp = makeCanvasDecal('mat_plate_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.rim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.rim;
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IT', cx, cy + h * 0.02, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.sauceStyle] || PALETTES.marinara;
        const sHex = rHex(applied.accentColor, p.sauce);
        const oHex = rHex(applied.accentColor, p.oil);
        if (matByName.mat_sauce_gloss) matByName.mat_sauce_gloss.color.set(sHex);
        if (matByName.mat_plate_rim) matByName.mat_plate_rim.color.set(p.rim);
        if (matByName.mat_pasta_noodle) matByName.mat_pasta_noodle.color.set(p.pasta);
        if (matByName.mat_cherry_tomato) matByName.mat_cherry_tomato.color.set(p.tomato);
        if (matByName.mat_garnish_gold) {
            matByName.mat_garnish_gold.color.set(oHex);
            setDayEmissive(matByName.mat_garnish_gold, oHex, 0.08);
            setNightEmissive(matByName.mat_garnish_gold, oHex, 1.15);
        }
    });

    const evalRimY = (r) => {
        const t = Math.max(0, Math.min(1, (r - L.rWell) / (L.rPlate * 0.96 - L.rWell)));
        return L.plateH * (0.72 + 0.24 * t);
    };

    const plateGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rFoot * 0.88, 0.004 * S], [L.rFoot * 0.92, 0], [L.rFoot, 0],
        [L.rFoot * 1.06, 0.012 * S], [L.rWell * 1.02, L.plateH * 0.52],
        [L.rPlate * 0.95, L.plateH * 0.82], [L.rPlate, L.plateH * 0.90],
        [L.rPlate * 0.985, L.plateH * 0.98], [L.rPlate * 0.95, L.plateH * 0.96],
        [L.rWell, L.plateH * 0.72], [L.rWell * 0.82, L.wellFloorY + 0.010 * S],
        [L.rWell * 0.52, L.wellFloorY], [0, L.wellFloorY]
    ], 24);
    const plateMesh = markNamedPart(makeMesh('plate_ceramic_body', plateGeo, matCeramic));
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const outerRimR0 = L.rPlate * 0.925, outerRimR1 = L.rPlate * 0.962;
    const outerStripeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [outerRimR0, evalRimY(outerRimR0) - 0.003 * S], [outerRimR1, evalRimY(outerRimR1) - 0.003 * S],
        [outerRimR1, evalRimY(outerRimR1) + 0.0045 * S], [outerRimR0, evalRimY(outerRimR0) + 0.0045 * S]
    ], 24));
    animGroup.add(makeMesh('plate_rim_stripe_outer', outerStripeGeo, matPlateRim));
    outerStripeGeo.dispose();

    const goldR0 = L.rPlate * 0.695, goldR1 = L.rPlate * 0.722;
    const goldRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [goldR0, evalRimY(goldR0) - 0.003 * S], [goldR1, evalRimY(goldR1) - 0.003 * S],
        [goldR1, evalRimY(goldR1) + 0.0042 * S], [goldR0, evalRimY(goldR0) + 0.0042 * S]
    ], 24));
    animGroup.add(makeMesh('plate_gold_filigree_ring', goldRingGeo, matGoldGlow));
    goldRingGeo.dispose();

    const medR = 0.017 * S;
    const medRadial = L.rPlate * 0.828;
    const medGeo = makeLatheProfile([
        [0, 0], [medR, 0], [medR * 0.96, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const medMesh = makeMesh('plate_rim_medallion', medGeo, matCeramic);
    medMesh.position.set(0, evalRimY(medRadial) - 0.001 * S, medRadial);
    medMesh.rotation.x = 0.16;
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('plate_rim_crest_decal', medMesh, matPlateStamp, [medR * 1.72, medR * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 18, hSeg: 14, amp: 0.09, freq: 3.1,
        scaleX: 1.0, scaleY: (L.moundH * 0.76) / L.rMound, scaleZ: 0.98, seed: 17
    });
    const moundMesh = markNamedPart(makeMesh('pasta_base_mound', moundGeo, matPasta));
    moundMesh.position.set(0, L.wellFloorY + L.moundH * 0.24, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const evalMoundY = (rx, rz) => {
        const dist = Math.hypot(rx, rz);
        const norm = Math.min(1.0, dist / (L.rMound * 1.04));
        return L.wellFloorY + L.moundH * (0.16 + 0.76 * Math.cos(norm * Math.PI * 0.5));
    };

    const strandCount = 14;
    for (let i = 0; i < strandCount; i++) {
        const tier = i < 6 ? 0 : (i < 11 ? 1 : 2);
        const baseAng = (i * 2.39996) + (rand() - 0.5) * 0.35;
        const arcSpan = (tier === 0 ? 1.85 : (tier === 1 ? 2.25 : 2.65)) + rand() * 0.45;
        const rStart = L.rMound * (tier === 0 ? 0.90 : (tier === 1 ? 0.68 : 0.40));
        const rEnd = L.rMound * (tier === 0 ? 0.54 : (tier === 1 ? 0.28 : 0.14));
        const pts = [];
        const steps = 8;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const ang = baseAng + u * arcSpan + Math.sin(u * Math.PI * 2.0) * 0.22;
            const rr = rStart + (rEnd - rStart) * u + Math.sin(u * Math.PI * 3.0 + i) * 0.012 * S;
            const px = Math.cos(ang) * rr;
            const pz = Math.sin(ang) * rr;
            const py = evalMoundY(px, pz) + (0.004 + 0.008 * Math.sin(u * Math.PI)) * S;
            pts.push([px, py, pz]);
        }
        const strandR = L.rStrand * (0.86 + rand() * 0.26);
        const strandGeo = makeTaperedTube(pts, [strandR * 0.82, strandR, strandR * 0.82], 16, 7, { profile: 'round', capEnds: true });
        const strandMesh = makeMesh(`pasta_strand_${i + 1}`, strandGeo, matPasta);
        animGroup.add(strandMesh);
        strandGeo.dispose();
    }

    const saucePoolR = L.rMound * 0.68;
    const saucePoolGeo = makeSmoothBlob(saucePoolR, {
        wSeg: 16, hSeg: 12, amp: 0.14, freq: 3.6,
        scaleX: 1.04, scaleY: 0.28 * portionHeight, scaleZ: 0.96, seed: 42
    });
    const saucePoolMesh = markNamedPart(makeMesh('sauce_center_pool', saucePoolGeo, matSauce));
    saucePoolMesh.position.set(0.004 * S, L.wellFloorY + L.moundH * 0.84, -0.003 * S);
    animGroup.add(saucePoolMesh);
    saucePoolGeo.dispose();

    const dripSpecs = [
        [0.45, 0.72, 0.032],
        [1.75, 0.76, 0.028],
        [2.95, 0.74, 0.030],
        [4.18, 0.70, 0.026],
        [5.35, 0.78, 0.029]
    ];
    for (let i = 0; i < dripSpecs.length; i++) {
        const [ang, rFrac, rBlob] = dripSpecs[i];
        const dx = Math.cos(ang) * L.rMound * rFrac;
        const dz = Math.sin(ang) * L.rMound * rFrac;
        const dy = evalMoundY(dx, dz) + 0.004 * S;
        const dripGeo = makeSmoothBlob(rBlob * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.95, seed: 60 + i * 7
        });
        const drip = makeMesh(`sauce_drip_${i + 1}`, dripGeo, matSauce);
        drip.position.set(dx, dy, dz);
        drip.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
        animGroup.add(drip);
        dripGeo.dispose();
    }

    for (let i = 0; i < L.meatballCount; i++) {
        const ang = (i / Math.max(1, L.meatballCount)) * Math.PI * 2.0 + 0.42;
        const ringR = L.meatballCount === 1 ? 0.0 : L.rMound * (L.meatballCount >= 4 ? 0.46 : 0.40);
        const mx = Math.cos(ang) * ringR;
        const mz = Math.sin(ang) * ringR;
        const my = evalMoundY(mx, mz) + L.rMeatball * 0.56;
        const mbGeo = makeSmoothBlob(L.rMeatball, {
            wSeg: 12, hSeg: 10, amp: 0.09, freq: 3.8, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.0, seed: 90 + i * 11
        });
        const mbMesh = markNamedPart(makeMesh(`meatball_${i + 1}`, mbGeo, matMeatball));
        mbMesh.position.set(mx, my, mz);
        mbMesh.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
        animGroup.add(mbMesh);
        mbGeo.dispose();

        const glazeGeo = makeSmoothBlob(L.rMeatball * 0.62, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 0.36, scaleZ: 0.92, seed: 130 + i * 5
        });
        const glazeMesh = makeMesh(`meatball_glaze_${i + 1}`, glazeGeo, matSauce);
        glazeMesh.position.set(mx + 0.002 * S, my + L.rMeatball * 0.72, mz - 0.002 * S);
        animGroup.add(glazeMesh);
        glazeGeo.dispose();
    }

    const crumbGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.013 * S, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.2)));
    for (let i = 0; i < 8; i++) {
        const ang = i * 2.39996 + 0.8;
        const rr = L.rMound * (0.14 + (i % 4) * 0.13);
        const px = Math.cos(ang) * rr;
        const pz = Math.sin(ang) * rr;
        const py = evalMoundY(px, pz) + 0.018 * S;
        const crumb = makeMesh(`parmesan_crumb_${i + 1}`, crumbGeo, matParmesan);
        crumb.position.set(px, py, pz);
        crumb.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
        crumb.scale.setScalar(0.82 + rand() * 0.45);
        animGroup.add(crumb);
    }
    crumbGeo.dispose();

    const oilPearlGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
        const ang = i * 1.256 + 0.3;
        const rr = L.rMound * (0.24 + (i % 2) * 0.18);
        const ox = Math.cos(ang) * rr;
        const oz = Math.sin(ang) * rr;
        const oy = evalMoundY(ox, oz) + 0.016 * S;
        const pearl = makeMesh(`oil_pearl_${i + 1}`, oilPearlGeo, matGoldGlow);
        pearl.position.set(ox, oy, oz);
        pearl.scale.set(1.1, 0.55, 1.0);
        animGroup.add(pearl);
    }
    oilPearlGeo.dispose();

    if (L.hasForkAndGarnish) {
        const basilCrownY = L.wellFloorY + L.moundH * 0.96;
        const stemGeo = makeTaperedTube([
            [0, basilCrownY - 0.014 * S, 0],
            [0.003 * S, basilCrownY + 0.010 * S, -0.002 * S]
        ], [0.0035 * S, 0.0024 * S], 6, 6, { capEnds: true });
        animGroup.add(makeMesh('basil_sprig_stem', stemGeo, matBasil));
        stemGeo.dispose();

        const leafGeo = makeCurvedPatch(0.032 * S, 0.044 * S, 0.0035 * S, 0.38, 0.24, { segX: 6, segY: 6, oval: 1.0 });
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            const leaf = makeMesh(`basil_leaf_${i + 1}`, leafGeo, matBasil);
            leaf.position.set(Math.cos(ang) * 0.018 * S, basilCrownY + 0.012 * S + i * 0.002 * S, Math.sin(ang) * 0.018 * S);
            leaf.rotation.set(-0.62 + (rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.18);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const tomatoGeo = makeLatheProfile([
            [0, 0], [0.017 * S, 0], [0.018 * S, 0.008 * S], [0.014 * S, 0.016 * S], [0, 0.020 * S]
        ], 12);
        const tomatoPositions = [
            [-L.rMound * 0.62, L.rMound * 0.36, 0.32, -0.28],
            [-L.rMound * 0.42, -L.rMound * 0.58, -0.35, 0.24]
        ];
        for (let i = 0; i < tomatoPositions.length; i++) {
            const [tx, tz, rx, rz] = tomatoPositions[i];
            const tom = makeMesh(`cherry_tomato_${i + 1}`, tomatoGeo, matTomato);
            tom.position.set(tx, evalMoundY(tx, tz) + 0.004 * S, tz);
            tom.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(tom);
        }
        tomatoGeo.dispose();

        const forkGroup = makeGroup('bistro_fork_group');
        forkGroup.position.set(L.rMound * 0.48, evalMoundY(L.rMound * 0.48, -L.rMound * 0.22) + 0.014 * S, -L.rMound * 0.22);
        forkGroup.rotation.set(0.18, -0.68, -0.34);
        animGroup.add(forkGroup);

        const handleGeo = makeTaperedTube([
            [0.036 * S, 0.006 * S, 0],
            [0.095 * S, 0.016 * S, 0],
            [0.168 * S, 0.022 * S, 0]
        ], [0.0055 * S, 0.0085 * S, 0.0115 * S], 12, 8, { profile: 'strap', aspect: 0.42, capEnds: true });
        forkGroup.add(markNamedPart(makeMesh('fork_handle', handleGeo, matFork)));
        handleGeo.dispose();

        const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.005 * S, 0.030 * S, 0.002 * S, 2, 2.4));
        const shoulderMesh = makeMesh('fork_shoulder', shoulderGeo, matFork);
        shoulderMesh.position.set(0.024 * S, 0.004 * S, 0);
        forkGroup.add(shoulderMesh);
        shoulderGeo.dispose();

        const tineOffsets = [-0.011, -0.0038, 0.0038, 0.011];
        for (let i = 0; i < tineOffsets.length; i++) {
            const tz = tineOffsets[i] * S;
            const tineGeo = makeTaperedTube([
                [0.018 * S, 0.004 * S, tz],
                [-0.012 * S, -0.003 * S, tz],
                [-0.038 * S, 0.003 * S, tz * 0.92]
            ], [0.0026 * S, 0.0022 * S, 0.0014 * S], 8, 6, { profile: 'round', capEnds: true });
            forkGroup.add(makeMesh(`fork_tine_${i + 1}`, tineGeo, matFork));
            tineGeo.dispose();
        }

        for (let t = 0; t < 2; t++) {
            const twirlPts = [];
            for (let k = 0; k <= 10; k++) {
                const a = (k / 10) * Math.PI * 2.0 + t * 0.9;
                twirlPts.push([
                    (-0.012 + t * 0.009) * S + Math.sin(a) * 0.005 * S,
                    Math.sin(a) * 0.014 * S,
                    Math.cos(a) * 0.021 * S
                ]);
            }
            const twirlGeo = makeTaperedTube(twirlPts, L.rStrand * 0.85, 14, 6, { profile: 'round', closed: true });
            forkGroup.add(makeMesh(`fork_twirl_strand_${t + 1}`, twirlGeo, matPasta));
            twirlGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.plateH + L.moundH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_spaghetti_plate', type: 'box', parentNode: animGroup, layer: 'pickup' });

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