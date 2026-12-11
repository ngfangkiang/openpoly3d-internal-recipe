// Asset: stylized_ice_cream_cone | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'stylized_ice_cream_cone',
    name: 'Stylized Ice Cream Cone',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['ice_cream', 'cone', 'dessert', 'food', 'sweet', 'summer', 'snack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry_vanilla', options: ['strawberry_vanilla', 'matcha_cream', 'choco_mint', 'berry_sorbet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scoopCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        coneHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Double Berry Swirl', values: { flavor: 'strawberry_vanilla', accentColor: '', scoopCount: 2, coneHeight: 0.28, hasToppings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Matcha Mini', values: { flavor: 'matcha_cream', accentColor: '', scoopCount: 1, coneHeight: 0.22, hasToppings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Choco-Mint Tower', values: { flavor: 'choco_mint', accentColor: '', scoopCount: 3, coneHeight: 0.34, hasToppings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Berry Sorbet', values: { flavor: 'berry_sorbet', accentColor: '#FF3B6B', scoopCount: 2, coneHeight: 0.28, hasToppings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Triple Matcha Bare', values: { flavor: 'matcha_cream', accentColor: '#FF9E2C', scoopCount: 3, coneHeight: 0.26, hasToppings: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['stylized_cupcake_tower', 'stylized_boba_milk_tea', 'stylized_donut_box', 'stylized_waffle_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry_vanilla', 'matcha_cream', 'choco_mint', 'berry_sorbet'], 'strawberry_vanilla');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scoopCount = clampInt(options.scoopCount, 1, 3, 2);
    const coneHeight = clamp(options.coneHeight, 0.22, 0.36, 0.28);
    const hasToppings = options.hasToppings !== undefined ? Boolean(options.hasToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, scoopCount, coneHeight, hasToppings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry_vanilla: {
            scoops: ['#FF9BB3', '#FFF5E1', '#F7C97E'],
            syrup: '#5C2C1D',
            sleeve: '#FFF6E5',
            ribbon: '#E04F6D',
            pearl: '#FFE066',
            sprinkles: ['#FF5C8A', '#4CC9F0', '#FFD166', '#80ED99']
        },
        matcha_cream: {
            scoops: ['#74A857', '#FFF6E5', '#A3C97A'],
            syrup: '#4A2B18',
            sleeve: '#F5EEDC',
            ribbon: '#3B6E38',
            pearl: '#FFD166',
            sprinkles: ['#F4A261', '#FFF6E5', '#E76F51', '#A8DADC']
        },
        choco_mint: {
            scoops: ['#7DE2C6', '#6B3E26', '#A7F0DA'],
            syrup: '#3D1F12',
            sleeve: '#EEF7F4',
            ribbon: '#2A9D8F',
            pearl: '#00E5FF',
            sprinkles: ['#5C2C1D', '#FFF6E5', '#FF9E2C', '#4CC9F0']
        },
        berry_sorbet: {
            scoops: ['#9B5DE5', '#F15BB5', '#72EFDD'],
            syrup: '#C9184A',
            sleeve: '#F9F0FF',
            ribbon: '#7B2CBF',
            pearl: '#FF3B6B',
            sprinkles: ['#FFBE0B', '#00F5D4', '#FF5C8A', '#FFF6E5']
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry_vanilla;
    const syrupHex = resolveHex(accentColor, pal.syrup);
    const pearlHex = resolveHex(accentColor, pal.pearl);

    const coneH = coneHeight * S;
    const rConeBot = 0.026 * S;
    const rConeTop = 0.088 * S;
    const rScoopBase = rConeTop * 1.04;
    const L = strictLayout({
        S, coneH, rConeBot, rConeTop, rScoopBase,
        rimH: 0.020 * S,
        sleeveY0: coneH * 0.24,
        sleeveY1: coneH * 0.68,
        scoopStepY: rScoopBase * 1.24,
        rCherry: 0.025 * S,
        rWafer: 0.012 * S,
        waferLen: 0.135 * S,
        coneSlopeRad: Math.atan2(rConeTop - rConeBot, coneH)
    });

    const matWaffle = makeMat('mat_waffle_cone', 'wood_natural', {
        color: '#D99B52', roughness: 0.82, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm'
    });
    const matWaffleRib = makeMat('mat_waffle_rib', 'wood_natural', {
        color: '#BA7B36', roughness: 0.78, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm'
    });
    const matSleeve = makeMat('mat_paper_sleeve', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_sleeve_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.54, metalness: 0.04
    });
    const matScoop1 = makeMat('mat_scoop_1', 'organic_skin', {
        color: pal.scoops[0], roughness: 0.44, metalness: 0.02,
        clearcoat: 0.18, clearcoatRoughness: 0.42, aoMode: 'warm'
    });
    const matScoop2 = makeMat('mat_scoop_2', 'organic_skin', {
        color: pal.scoops[1], roughness: 0.44, metalness: 0.02,
        clearcoat: 0.18, clearcoatRoughness: 0.42, aoMode: 'warm'
    });
    const matScoop3 = makeMat('mat_scoop_3', 'organic_skin', {
        color: pal.scoops[2], roughness: 0.44, metalness: 0.02,
        clearcoat: 0.18, clearcoatRoughness: 0.42, aoMode: 'warm'
    });
    const matSyrup = makeMat('mat_syrup_glaze', 'secondary_trim', {
        color: syrupHex, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.78, clearcoatRoughness: 0.12
    });
    const matWhip = makeMat('mat_whipped_cream', 'organic_skin', {
        color: '#FFF9F0', roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matCherry = makeMat('mat_cherry_gloss', 'secondary_trim', {
        color: '#D91E36', roughness: 0.10, metalness: 0.08,
        clearcoat: 0.88, clearcoatRoughness: 0.08
    });
    const matStem = makeMat('mat_cherry_stem', 'wood_natural', {
        color: '#4F772D', roughness: 0.64, metalness: 0.02
    });
    const matWafer = makeMat('mat_wafer_stick', 'wood_natural', {
        color: '#C78A4A', roughness: 0.74, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWaferStripe = makeMat('mat_wafer_stripe', 'primary_surface', {
        color: '#5A331C', roughness: 0.56, metalness: 0.02
    });
    const matPearl = makeMat('mat_sugar_pearl', 'emissive_core', {
        color: pearlHex, roughness: 0.16, metalness: 0.12,
        emissive: pearlHex, emissiveIntensity: nightMode ? 1.30 : 0.10,
        dayEmissive: pearlHex, dayEmissiveIntensity: 0.10,
        nightEmissive: pearlHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matSprinkles = pal.sprinkles.map((hex, i) => makeMat(`mat_sprinkle_${i + 1}`, 'secondary_trim', {
        color: hex, roughness: 0.24, metalness: 0.04
    }));

    const matSleeveDecal = makeCanvasDecal('mat_parlor_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ribbon;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D99B52';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.13, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.13, cy + h * 0.02);
        ctx.lineTo(cx, cy + h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.scoops[0];
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.ribbon;
        ctx.font = `700 ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GELATO', cx, cy - h * 0.23, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry_vanilla;
        const sHex = rHex(applied.accentColor, p.syrup);
        const pHex = rHex(applied.accentColor, p.pearl);
        if (matByName.mat_scoop_1) matByName.mat_scoop_1.color.set(p.scoops[0]);
        if (matByName.mat_scoop_2) matByName.mat_scoop_2.color.set(p.scoops[1]);
        if (matByName.mat_scoop_3) matByName.mat_scoop_3.color.set(p.scoops[2]);
        if (matByName.mat_syrup_glaze) matByName.mat_syrup_glaze.color.set(sHex);
        if (matByName.mat_paper_sleeve) matByName.mat_paper_sleeve.color.set(p.sleeve);
        if (matByName.mat_sleeve_ribbon) matByName.mat_sleeve_ribbon.color.set(p.ribbon);
        if (matByName.mat_sugar_pearl) {
            matByName.mat_sugar_pearl.color.set(pHex);
            setDayEmissive(matByName.mat_sugar_pearl, pHex, 0.10);
            setNightEmissive(matByName.mat_sugar_pearl, pHex, 1.30);
        }
        for (let i = 0; i < 4; i++) {
            const sm = matByName[`mat_sprinkle_${i + 1}`];
            if (sm && p.sprinkles[i]) sm.color.set(p.sprinkles[i]);
        }
    });

    const evalConeR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.coneH));
        return L.rConeBot + (L.rConeTop - L.rConeBot) * u;
    };

    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rConeBot * 0.82, 0],
        [L.rConeBot, 0.008 * S],
        [evalConeR(L.coneH * 0.35), L.coneH * 0.35],
        [evalConeR(L.coneH * 0.72), L.coneH * 0.72],
        [L.rConeTop, L.coneH - L.rimH * 0.4],
        [L.rConeTop * 0.88, L.coneH],
        [0, L.coneH - 0.018 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cone_waffle_body', coneGeo, matWaffle)));
    coneGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rConeTop * 0.86, L.coneH - L.rimH],
        [L.rConeTop * 1.07, L.coneH - L.rimH * 0.72],
        [L.rConeTop * 1.09, L.coneH - L.rimH * 0.20],
        [L.rConeTop * 1.01, L.coneH + 0.006 * S],
        [L.rConeTop * 0.86, L.coneH + 0.004 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cone_waffle_rim', rimGeo, matWaffleRib)));
    rimGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const dir = i < 3 ? 1 : -1;
        const startDeg = (i % 3) * 120 + (dir < 0 ? 60 : 0);
        const ribGeo = wrapRibbonOnSurface(
            (y) => evalConeR(y) + 0.0012 * S,
            0.016 * S,
            L.coneH - L.rimH * 0.85,
            { turns: 0.62 * dir, samples: 16, thickness: 0.0045 * S, width: 0.0055 * S, embed: 0.0020 * S, startDeg, profile: 'strap' }
        );
        animGroup.add(makeMesh(`cone_waffle_rib_${i + 1}`, ribGeo, matWaffleRib));
        ribGeo.dispose();
    }

    const rSlvBot = evalConeR(L.sleeveY0) + 0.0055 * S;
    const rSlvTop = evalConeR(L.sleeveY1) + 0.0065 * S;
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalConeR(L.sleeveY0) - 0.002 * S, L.sleeveY0],
        [rSlvBot, L.sleeveY0],
        [rSlvTop, L.sleeveY1],
        [rSlvTop - 0.003 * S, L.sleeveY1 + 0.004 * S],
        [evalConeR(L.sleeveY1) - 0.002 * S, L.sleeveY1]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cone_paper_sleeve', sleeveGeo, matSleeve)));
    sleeveGeo.dispose();

    const ribY0 = L.sleeveY1 - 0.020 * S;
    const ribY1 = L.sleeveY1 - 0.006 * S;
    const ribbonGeo = makeLatheProfile([
        [evalConeR(ribY0) + 0.005 * S, ribY0],
        [evalConeR(ribY0) + 0.0095 * S, ribY0 + 0.002 * S],
        [evalConeR(ribY1) + 0.0095 * S, ribY1 - 0.002 * S],
        [evalConeR(ribY1) + 0.005 * S, ribY1]
    ], 20);
    animGroup.add(makeMesh('cone_sleeve_ribbon', ribbonGeo, matRibbon));
    ribbonGeo.dispose();

    const sealY = (L.sleeveY0 + L.sleeveY1) * 0.50;
    const sealZ = evalConeR(sealY) + 0.0075 * S;
    const sealD = 0.044 * S;
    const sealGeo = makeRoundedBox(sealD, sealD, 0.008 * S, 0.0035 * S, 2, 2.2);
    const sealMesh = makeMesh('cone_sleeve_seal', sealGeo, matSleeve);
    sealMesh.position.set(0, sealY, sealZ);
    sealMesh.rotation.x = -L.coneSlopeRad;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('cone_sleeve_emblem', sealMesh, matSleeveDecal, [sealD * 0.88, sealD * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const scoopMats = [matScoop1, matScoop2, matScoop3];
    const scoopInfos = [];
    for (let s = 0; s < scoopCount; s++) {
        const shrink = s === 0 ? 1.0 : (s === 1 ? 0.88 : 0.77);
        const rScoop = L.rScoopBase * shrink;
        const scX = s === 0 ? 0 : (s === 1 ? -0.010 * S : 0.009 * S);
        const scZ = s === 0 ? 0 : (s === 1 ? 0.006 * S : -0.007 * S);
        const scY = s === 0
            ? L.coneH + rScoop * 0.54
            : scoopInfos[s - 1].y + scoopInfos[s - 1].r * 0.74 + rScoop * 0.44;
        const sMat = scoopMats[s % scoopMats.length];

        const scoopGeo = makeSmoothBlob(rScoop, {
            wSeg: 18, hSeg: 14, amp: 0.055, freq: 3.1,
            scaleX: 1.03, scaleY: 0.94, scaleZ: 1.03, seed: 101 + s * 37
        });
        const scoopMesh = markNamedPart(makeMesh(`scoop_${s + 1}_main`, scoopGeo, sMat));
        scoopMesh.position.set(scX, scY, scZ);
        scoopMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(scoopMesh);
        scoopGeo.dispose();

        const ruffleCount = 5;
        for (let k = 0; k < ruffleCount; k++) {
            const ang = (k / ruffleCount) * Math.PI * 2 + s * 0.55;
            const rSkirt = rScoop * 0.36;
            const skirtGeo = makeSmoothBlob(rSkirt, {
                wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6,
                scaleX: 1.18, scaleY: 0.66, scaleZ: 1.05, seed: 210 + s * 29 + k * 11
            });
            const skirtMesh = makeMesh(`scoop_${s + 1}_skirt_${k + 1}`, skirtGeo, sMat);
            const orbitR = rScoop * 0.76;
            skirtMesh.position.set(
                scX + Math.cos(ang) * orbitR,
                scY - rScoop * 0.48,
                scZ + Math.sin(ang) * orbitR
            );
            skirtMesh.rotation.set((rand() - 0.5) * 0.14, -ang, 0.22);
            animGroup.add(skirtMesh);
            skirtGeo.dispose();
        }

        scoopInfos.push({ x: scX, y: scY, z: scZ, r: rScoop, topY: scY + rScoop * 0.92 });
    }

    const topScoop = scoopInfos[scoopInfos.length - 1];
    const crownCapGeo = makeSmoothBlob(topScoop.r * 0.42, {
        wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.0,
        scaleX: 1.08, scaleY: 0.52, scaleZ: 1.08, seed: 404
    });
    const crownCap = makeMesh('scoop_top_swirl_cap', crownCapGeo, scoopMats[(scoopCount - 1) % scoopMats.length]);
    crownCap.position.set(topScoop.x, topScoop.topY - topScoop.r * 0.10, topScoop.z);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    if (hasToppings) {
        const syrupCapGeo = makeSmoothBlob(topScoop.r * 0.88, {
            wSeg: 16, hSeg: 10, amp: 0.04, freq: 3.6,
            scaleX: 1.02, scaleY: 0.48, scaleZ: 1.02, seed: 512
        });
        const syrupCap = markNamedPart(makeMesh('topping_syrup_cap', syrupCapGeo, matSyrup));
        syrupCap.position.set(topScoop.x, topScoop.y + topScoop.r * 0.52, topScoop.z);
        animGroup.add(syrupCap);
        syrupCapGeo.dispose();

        for (let d = 0; d < 5; d++) {
            const ang = (d / 5) * Math.PI * 2 + 0.35;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const dropFrac = 0.52 + (d % 3) * 0.16;
            const dripPts = [];
            const dripRads = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const el = (0.72 - t * dropFrac) * Math.PI * 0.5;
                const rr = topScoop.r * 1.015;
                dripPts.push([
                    topScoop.x + c * Math.cos(el) * rr,
                    topScoop.y + Math.sin(el) * rr * 0.94,
                    topScoop.z + sn * Math.cos(el) * rr
                ]);
                dripRads.push((k === 5 ? 0.0085 : 0.0058 - t * 0.0012) * S);
            }
            const dripGeo = makeTaperedTube(dripPts, dripRads, 10, 6);
            animGroup.add(makeMesh(`topping_syrup_drip_${d + 1}`, dripGeo, matSyrup));
            dripGeo.dispose();
        }

        const whipBaseY = topScoop.topY - 0.006 * S;
        const whipGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.040 * S, 0.014 * S],
            [0.028 * S, 0.028 * S],
            [0.030 * S, 0.038 * S],
            [0.016 * S, 0.050 * S],
            [0, 0.056 * S]
        ], 14);
        const whipMesh = markNamedPart(makeMesh('topping_whip_rosette', whipGeo, matWhip));
        whipMesh.position.set(topScoop.x, whipBaseY, topScoop.z);
        animGroup.add(whipMesh);
        whipGeo.dispose();

        const cherryY = whipBaseY + 0.048 * S;
        const cherryGeo = makeLatheProfile([
            [0, -L.rCherry * 0.85],
            [L.rCherry * 0.82, -L.rCherry * 0.65],
            [L.rCherry * 1.04, 0],
            [L.rCherry * 0.88, L.rCherry * 0.72],
            [L.rCherry * 0.32, L.rCherry * 0.92],
            [0, L.rCherry * 0.72]
        ], 14);
        const cherryMesh = markNamedPart(makeMesh('topping_cherry_fruit', cherryGeo, matCherry));
        cherryMesh.position.set(topScoop.x - 0.004 * S, cherryY + L.rCherry * 0.55, topScoop.z + 0.005 * S);
        cherryMesh.rotation.z = 0.14;
        animGroup.add(cherryMesh);
        cherryGeo.dispose();

        const stemBase = [topScoop.x - 0.006 * S, cherryY + L.rCherry * 1.25, topScoop.z + 0.005 * S];
        const stemGeo = makeTaperedTube([
            stemBase,
            [stemBase[0] - 0.008 * S, stemBase[1] + 0.022 * S, stemBase[2] - 0.004 * S],
            [stemBase[0] + 0.010 * S, stemBase[1] + 0.042 * S, stemBase[2] - 0.010 * S]
        ], [0.0026 * S, 0.0020 * S, 0.0032 * S], 8, 6);
        animGroup.add(makeMesh('topping_cherry_stem', stemGeo, matStem));
        stemGeo.dispose();

        const waferGroup = new THREE.Group();
        waferGroup.name = 'topping_wafer_assembly';
        waferGroup.position.set(topScoop.x + topScoop.r * 0.36, topScoop.y + topScoop.r * 0.52, topScoop.z - topScoop.r * 0.18);
        waferGroup.rotation.set(-0.22, 0.35, -0.46);
        const waferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rWafer, 0],
            [L.rWafer, L.waferLen],
            [L.rWafer * 0.62, L.waferLen],
            [L.rWafer * 0.62, L.waferLen - 0.012 * S],
            [0, L.waferLen - 0.012 * S]
        ], 12));
        waferGroup.add(markNamedPart(makeMesh('topping_wafer_stick', waferGeo, matWafer)));
        waferGeo.dispose();

        const waferStripeGeo = wrapRibbonOnSurface(L.rWafer + 0.0008 * S, 0.008 * S, L.waferLen - 0.006 * S, {
            turns: 2.2, samples: 18, thickness: 0.0022 * S, width: 0.0042 * S, embed: 0.0010 * S, profile: 'strap'
        });
        waferGroup.add(makeMesh('topping_wafer_stripe', waferStripeGeo, matWaferStripe));
        waferStripeGeo.dispose();
        animGroup.add(waferGroup);

        const sprinkleGeo = makeRoundedBox(0.0055 * S, 0.015 * S, 0.0055 * S, 0.0022 * S, 1, 2.2);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + 0.2;
            const el = (0.36 + (i % 3) * 0.14) * Math.PI * 0.5;
            const rr = topScoop.r * 1.01;
            const sp = makeMesh(`topping_sprinkle_${i + 1}`, sprinkleGeo, matSprinkles[i % matSprinkles.length]);
            sp.position.set(
                topScoop.x + Math.cos(ang) * Math.cos(el) * rr,
                topScoop.y + Math.sin(el) * rr * 0.94,
                topScoop.z + Math.sin(ang) * Math.cos(el) * rr
            );
            sp.rotation.set(0.7 + rand() * 0.8, ang, 0.4 + rand() * 0.8);
            animGroup.add(sp);
        }
        sprinkleGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.12) * Math.PI;
            const el = 0.56 * Math.PI * 0.5;
            const rr = topScoop.r * 1.02;
            const pearl = makeMesh(`topping_sugar_pearl_${i + 1}`, pearlGeo, matPearl);
            pearl.position.set(
                topScoop.x + Math.cos(ang) * Math.cos(el) * rr,
                topScoop.y + Math.sin(el) * rr * 0.94,
                topScoop.z + Math.sin(ang) * Math.cos(el) * rr
            );
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coneH * 0.82, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ice_cream_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}