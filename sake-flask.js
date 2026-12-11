// Asset: sake_flask | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese ceramic tokkuri sake flask with bamboo stopper, mizuhiki tassel, ochoko cup, and lacquered tray.
export const meta = {
    id: 'sake_flask',
    name: 'Artisanal Sake Flask',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage'],
    sceneTags: ['sake', 'tokkuri', 'flask', 'japanese', 'ceramic', 'food', 'drink', 'pickup', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'celadon_ivory', options: ['celadon_ivory', 'indigo_sometsuke', 'obsidian_kintsugi', 'vermilion_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasOchokoAndTray: { type: 'boolean', group: 'structure', default: true },
        hasCordAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Izakaya Tokkuri Set', values: { glazeStyle: 'celadon_ivory', accentColor: '', bodyHeight: 0.34, hasOchokoAndTray: true, hasCordAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Travel Flask', values: { glazeStyle: 'indigo_sometsuke', accentColor: '', bodyHeight: 0.28, hasOchokoAndTray: false, hasCordAndTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Kintsugi Set', values: { glazeStyle: 'obsidian_kintsugi', accentColor: '#E6B84C', bodyHeight: 0.40, hasOchokoAndTray: true, hasCordAndTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Lantern Warm Sake', values: { glazeStyle: 'vermilion_lacquer', accentColor: '#FF9E2C', bodyHeight: 0.36, hasOchokoAndTray: true, hasCordAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Flask Only', values: { glazeStyle: 'indigo_sometsuke', accentColor: '#C93B4B', bodyHeight: 0.38, hasOchokoAndTray: false, hasCordAndTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bento_lunch_box', 'ramen_bowl_set', 'japanese_tea_kettle', 'izakaya_paper_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeBonePivot, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['celadon_ivory', 'indigo_sometsuke', 'obsidian_kintsugi', 'vermilion_lacquer'], 'celadon_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.28, 0.42, 0.34);
    const hasOchokoAndTray = options.hasOchokoAndTray !== undefined ? Boolean(options.hasOchokoAndTray) : true;
    const hasCordAndTag = options.hasCordAndTag !== undefined ? Boolean(options.hasCordAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, bodyHeight, hasOchokoAndTray, hasCordAndTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        celadon_ivory: {
            body: '#E8E2D0',
            band: '#6C9A8B',
            clay: '#9A836B',
            cord: '#C93B4B',
            brass: '#D4A24C',
            tray: '#4A2B1D',
            sake: '#FFF1C9',
            glow: '#FF9E2C'
        },
        indigo_sometsuke: {
            body: '#EEF2F6',
            band: '#284B7A',
            clay: '#8F7D6A',
            cord: '#C93B4B',
            brass: '#C9A254',
            tray: '#3B251A',
            sake: '#FFF4D4',
            glow: '#62B6FF'
        },
        obsidian_kintsugi: {
            body: '#2E3238',
            band: '#D4A24C',
            clay: '#574E46',
            cord: '#B8333E',
            brass: '#E6B84C',
            tray: '#261A16',
            sake: '#FBE6B2',
            glow: '#FFB347'
        },
        vermilion_lacquer: {
            body: '#B83232',
            band: '#2B2422',
            clay: '#7E5E49',
            cord: '#E6B84C',
            brass: '#E2B452',
            tray: '#2B1B18',
            sake: '#FFF0C2',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.celadon_ivory;
    const cordHex = resolveHex(accentColor, pal.cord);
    const glowHex = resolveHex(accentColor, pal.glow);

    const trayFootH = 0.016 * S;
    const trayH = 0.032 * S;
    const trayRecess = 0.014 * S;
    const trayFloorY = hasOchokoAndTray ? (trayFootH + trayH - trayRecess) : 0;
    const flaskBaseY = hasOchokoAndTray ? (trayFloorY - 0.002 * S) : 0;

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        neckH: 0.095 * S,
        rFoot: 0.064 * S,
        rBelly: 0.106 * S,
        rNeck: 0.034 * S,
        rLip: 0.046 * S,
        trayW: 0.43 * S,
        trayD: 0.30 * S,
        trayH,
        trayFootH,
        trayBorder: 0.022 * S,
        trayRecess,
        trayFloorY,
        flaskBaseY,
        flaskX: hasOchokoAndTray ? -0.068 * S : 0,
        flaskZ: hasOchokoAndTray ? -0.010 * S : 0,
        cupX: 0.106 * S,
        cupZ: 0.032 * S,
        rCup: 0.046 * S,
        cupH: 0.064 * S
    });

    const matCeramic = makeMat('mat_ceramic_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matBand = makeMat('mat_ceramic_band', 'secondary_trim', {
        color: pal.band, roughness: 0.34, metalness: glazeStyle === 'obsidian_kintsugi' ? 0.52 : 0.10,
        hdrMetalness: glazeStyle === 'obsidian_kintsugi' ? 0.86 : 0.12, aoMode: 'warm'
    });
    const matClay = makeMat('mat_clay_foot', 'stone_mineral', {
        color: pal.clay, roughness: 0.88, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matBamboo = makeMat('mat_bamboo_stopper', 'wood_natural', {
        color: '#C99B63', roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTray = makeMat('mat_lacquer_tray', 'wood_natural', {
        color: pal.tray, roughness: 0.36, metalness: 0.05,
        clearcoat: 0.45, clearcoatRoughness: 0.18, microKind: 'wood', aoMode: 'warm'
    });
    const matCord = makeMat('mat_cord_cloth', 'cloth_accent', {
        color: cordHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSake = makeMat('mat_sake_liquid', 'emissive_core', {
        color: pal.sake, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B83232';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#B83232';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#284B7A';
        ctx.lineWidth = w * 0.032;
        for (let row = 0; row < 2; row++) {
            const wy = cy + h * (0.09 + row * 0.11);
            ctx.beginPath();
            ctx.arc(cx - w * 0.14, wy, w * 0.14, Math.PI * 1.15, Math.PI * 1.85);
            ctx.arc(cx + w * 0.14, wy, w * 0.14, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#B83232';
        ctx.font = `bold ${Math.round(w * 0.17)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('銘酒', cx, cy - h * 0.08, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.02 });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#DFC08E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C2D2D';
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.fillStyle = '#2B1F1A';
        ctx.font = `bold ${Math.round(w * 0.46)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('酒', w * 0.5, h * 0.36, w * 0.72);
        ctx.fillStyle = '#B83232';
        ctx.fillRect(w * 0.33, h * 0.64, w * 0.34, h * 0.20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.18)}px serif`;
        ctx.fillText('極上', w * 0.5, h * 0.74, w * 0.30);
    }, { width: 256, height: 384, transparent: false, roughness: 0.68, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.celadon_ivory;
        const cHex = rHex(applied.accentColor, p.cord);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ceramic_body) matByName.mat_ceramic_body.color.set(p.body);
        if (matByName.mat_ceramic_band) matByName.mat_ceramic_band.color.set(p.band);
        if (matByName.mat_clay_foot) matByName.mat_clay_foot.color.set(p.clay);
        if (matByName.mat_lacquer_tray) matByName.mat_lacquer_tray.color.set(p.tray);
        if (matByName.mat_cord_cloth) matByName.mat_cord_cloth.color.set(cHex);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_sake_liquid) {
            matByName.mat_sake_liquid.color.set(p.sake);
            setDayEmissive(matByName.mat_sake_liquid, gHex, 0.10);
            setNightEmissive(matByName.mat_sake_liquid, gHex, 1.15);
        }
    });

    const evalFlaskR = (y) => {
        if (y <= 0.020 * S) return L.rFoot;
        if (y < L.bodyH) {
            const u = (y - 0.020 * S) / Math.max(0.001, L.bodyH - 0.020 * S);
            const bellyCurve = Math.sin(Math.pow(u, 0.78) * Math.PI);
            const baseR = L.rFoot * (1 - u) + L.rNeck * u;
            return baseR + (L.rBelly - baseR) * bellyCurve;
        }
        const v = clamp((y - L.bodyH) / Math.max(0.001, L.neckH), 0, 1, 0);
        const waistPinch = -0.004 * S * Math.sin(v * Math.PI);
        const lipFlare = (L.rLip - L.rNeck) * Math.pow(v, 2.2);
        return L.rNeck + waistPinch + lipFlare;
    };

    const flaskGroup = makeGroup('tokkuri_flask_group');
    flaskGroup.position.set(L.flaskX, L.flaskBaseY, L.flaskZ);
    animGroup.add(flaskGroup);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.96, 0],
        [L.rFoot * 1.02, 0.008 * S],
        [L.rFoot * 0.94, 0.022 * S],
        [0, 0.022 * S]
    ], 18);
    flaskGroup.add(markNamedPart(makeMesh('flask_clay_foot', footGeo, matClay)));
    footGeo.dispose();

    const bodyPts = [[0, 0.018 * S]];
    const bodySteps = 16;
    for (let i = 0; i <= bodySteps; i++) {
        const y = 0.018 * S + (i / bodySteps) * (L.bodyH + L.neckH - 0.018 * S);
        bodyPts.push([evalFlaskR(y), y]);
    }
    bodyPts.push([L.rLip * 0.72, L.bodyH + L.neckH + 0.004 * S]);
    bodyPts.push([L.rNeck * 0.70, L.bodyH + L.neckH * 0.78]);
    bodyPts.push([0, L.bodyH + L.neckH * 0.72]);
    const bodyGeo = makeLatheProfile(bodyPts, 20);
    flaskGroup.add(markNamedPart(makeMesh('flask_ceramic_body', bodyGeo, matCeramic)));
    bodyGeo.dispose();

    const shoulderY0 = L.bodyH * 0.64;
    const shoulderY1 = L.bodyH * 0.76;
    const shoulderPts = [];
    for (let i = 0; i <= 4; i++) {
        const y = shoulderY0 + (i / 4) * (shoulderY1 - shoulderY0);
        const pad = (i === 0 || i === 4) ? 0.0015 * S : 0.0055 * S;
        shoulderPts.push([evalFlaskR(y) + pad, y]);
    }
    const shoulderBandGeo = makeLatheProfile(shoulderPts, 20);
    flaskGroup.add(markNamedPart(makeMesh('flask_shoulder_band', shoulderBandGeo, matBand)));
    shoulderBandGeo.dispose();

    const lowerY0 = L.bodyH * 0.16;
    const lowerY1 = L.bodyH * 0.24;
    const lowerPts = [];
    for (let i = 0; i <= 4; i++) {
        const y = lowerY0 + (i / 4) * (lowerY1 - lowerY0);
        const pad = (i === 0 || i === 4) ? 0.0015 * S : 0.0048 * S;
        lowerPts.push([evalFlaskR(y) + pad, y]);
    }
    const lowerBandGeo = makeLatheProfile(lowerPts, 20);
    flaskGroup.add(makeMesh('flask_lower_glaze_band', lowerBandGeo, matBand));
    lowerBandGeo.dispose();

    const lipRimY = L.bodyH + L.neckH;
    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 0.74, lipRimY - 0.004 * S],
        [L.rLip + 0.005 * S, lipRimY - 0.002 * S],
        [L.rLip + 0.005 * S, lipRimY + 0.006 * S],
        [L.rLip * 0.72, lipRimY + 0.006 * S]
    ], 16));
    flaskGroup.add(markNamedPart(makeMesh('flask_lip_gold_rim', lipRimGeo, matBrass)));
    lipRimGeo.dispose();

    const collarY = L.bodyH + 0.012 * S;
    const rCollarBase = evalFlaskR(collarY);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rCollarBase - 0.002 * S, collarY - 0.008 * S],
        [rCollarBase + 0.011 * S, collarY - 0.005 * S],
        [rCollarBase + 0.011 * S, collarY + 0.012 * S],
        [rCollarBase - 0.002 * S, collarY + 0.015 * S]
    ], 16));
    flaskGroup.add(markNamedPart(makeMesh('flask_neck_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(
            Math.cos(ang) * (rCollarBase + 0.010 * S),
            collarY + 0.003 * S,
            Math.sin(ang) * (rCollarBase + 0.010 * S)
        );
        flaskGroup.add(stud);
    }
    studGeo.dispose();

    const stopperPlugGeo = makeLatheProfile([
        [0, lipRimY - 0.022 * S],
        [L.rNeck * 0.64, lipRimY - 0.022 * S],
        [L.rLip * 0.72, lipRimY + 0.020 * S],
        [0, lipRimY + 0.020 * S]
    ], 14);
    flaskGroup.add(markNamedPart(makeMesh('flask_stopper_plug', stopperPlugGeo, matBamboo)));
    stopperPlugGeo.dispose();

    const stopperCapGeo = makeLatheProfile([
        [0, lipRimY + 0.014 * S],
        [L.rLip * 0.88, lipRimY + 0.016 * S],
        [L.rLip * 0.98, lipRimY + 0.028 * S],
        [L.rLip * 0.76, lipRimY + 0.044 * S],
        [0, lipRimY + 0.048 * S]
    ], 16);
    flaskGroup.add(markNamedPart(makeMesh('flask_stopper_cap', stopperCapGeo, matBamboo)));
    stopperCapGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lipRimY + 0.044 * S],
        [0.016 * S, lipRimY + 0.046 * S],
        [0.018 * S, lipRimY + 0.056 * S],
        [0.009 * S, lipRimY + 0.068 * S],
        [0, lipRimY + 0.072 * S]
    ], 12));
    flaskGroup.add(markNamedPart(makeMesh('flask_stopper_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    const spiritGemGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const spiritGem = makeMesh('flask_finial_spirit_gem', spiritGemGeo, matSake);
    spiritGem.position.set(0, lipRimY + 0.074 * S, 0);
    flaskGroup.add(markNamedPart(spiritGem));
    spiritGemGeo.dispose();

    const medY = L.bodyH * 0.45;
    const medR = evalFlaskR(medY);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.038 * S, 0.005 * S],
        [0.034 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = makeMesh('flask_front_seal_medallion', medGeo, matBrass);
    medMesh.position.set(0, medY, medR - 0.004 * S);
    flaskGroup.add(markNamedPart(medMesh));
    medGeo.dispose();

    mountSurfaceDecal('flask_front_crest_decal', medMesh, matCrestDecal, [0.060 * S, 0.060 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: flaskGroup
    });

    const backStampY = L.bodyH * 0.34;
    const backStampR = evalFlaskR(backStampY);
    const backStampGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    const backStamp = makeMesh('flask_back_kiln_stamp', backStampGeo, matClay);
    backStamp.position.set(0, backStampY, -(backStampR - 0.003 * S));
    flaskGroup.add(backStamp);
    backStampGeo.dispose();

    const dripAngles = [0.65, 2.35, -1.85];
    for (let i = 0; i < dripAngles.length; i++) {
        const ang = dripAngles[i];
        const yTop = shoulderY0 + 0.010 * S;
        const dropLen = (0.034 + (i % 2) * 0.016) * S;
        const pts = [];
        for (let k = 0; k <= 4; k++) {
            const y = yTop - (k / 4) * dropLen;
            const r = evalFlaskR(y) + 0.003 * S;
            pts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
        }
        const dripGeo = makeTaperedTube(pts, [0.007 * S, 0.005 * S, 0.0085 * S], 8, 6);
        flaskGroup.add(makeMesh(`flask_glaze_drip_${i + 1}`, dripGeo, matBand));
        dripGeo.dispose();
    }

    if (hasCordAndTag) {
        const cordY = L.bodyH + 0.036 * S;
        const rCord = evalFlaskR(cordY) + 0.005 * S;
        const wrapPts = [];
        const wrapSegs = 28;
        for (let i = 0; i <= wrapSegs; i++) {
            const t = i / wrapSegs;
            const a = t * Math.PI * 4.0;
            const y = cordY - 0.008 * S + t * 0.018 * S;
            wrapPts.push([Math.sin(a) * rCord, y, Math.cos(a) * rCord]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.0055 * S, 28, 6);
        flaskGroup.add(markNamedPart(makeMesh('flask_mizuhiki_wrap', wrapGeo, matCord)));
        wrapGeo.dispose();

        const knotAng = 0.68;
        const knotX = Math.sin(knotAng) * (rCord + 0.006 * S);
        const knotZ = Math.cos(knotAng) * (rCord + 0.006 * S);
        const knotGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.3);
        const knotMesh = makeMesh('flask_mizuhiki_knot', knotGeo, matCord);
        knotMesh.position.set(knotX, cordY + 0.002 * S, knotZ);
        knotMesh.rotation.y = knotAng;
        flaskGroup.add(knotMesh);
        knotGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
        const beadMesh = makeMesh('flask_cord_ojime_bead', beadGeo, matBrass);
        beadMesh.position.set(Math.sin(knotAng) * (rCord + 0.014 * S), cordY - 0.012 * S, Math.cos(knotAng) * (rCord + 0.014 * S));
        flaskGroup.add(beadMesh);
        beadGeo.dispose();

        const tagW = 0.044 * S;
        const tagH = 0.066 * S;
        const tagD = 0.009 * S;
        const tagY = L.bodyH * 0.54;
        let maxTagSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const ySample = (tagY - tagH * 0.5) + (k / 6) * (cordY - (tagY - tagH * 0.5));
            maxTagSpanR = Math.max(maxTagSpanR, evalFlaskR(ySample));
        }
        const rTag = maxTagSpanR + tagD * 0.5 + 0.010 * S;
        const tagX = Math.sin(knotAng) * rTag;
        const tagZ = Math.cos(knotAng) * rTag;

        const tagStrPts = [
            [Math.sin(knotAng) * (rCord + 0.006 * S), cordY - 0.004 * S, Math.cos(knotAng) * (rCord + 0.006 * S)],
            [Math.sin(knotAng) * (rTag + 0.004 * S), (cordY + tagY + tagH * 0.5) * 0.5, Math.cos(knotAng) * (rTag + 0.004 * S)],
            [tagX, tagY + tagH * 0.46, tagZ]
        ];
        const tagStrGeo = makeTaperedTube(tagStrPts, 0.0038 * S, 10, 6);
        flaskGroup.add(makeMesh('flask_tag_string', tagStrGeo, matCord));
        tagStrGeo.dispose();

        const tagGroup = makeGroup('flask_tag_holder');
        tagGroup.position.set(tagX, tagY, tagZ);
        tagGroup.rotation.set(0, knotAng, (rand() - 0.5) * 0.06);
        flaskGroup.add(tagGroup);

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.3);
        const tagMesh = makeMesh('flask_wooden_tag', tagGeo, matBamboo);
        tagGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_calligraphy_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0035 * S,
            parent: tagGroup
        });

        const tasselAng = -0.78;
        const tasselTopY = cordY - 0.004 * S;
        const tasselLen = L.bodyH * 0.44;
        let maxTasselSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const ySample = (tasselTopY - tasselLen) + (k / 6) * tasselLen;
            maxTasselSpanR = Math.max(maxTasselSpanR, evalFlaskR(ySample));
        }
        const rTasselOut = maxTasselSpanR + 0.014 * S;
        const tasselPivot = makeBonePivot('tassel_pivot', flaskGroup, [
            Math.sin(tasselAng) * (rCord + 0.004 * S),
            tasselTopY,
            Math.cos(tasselAng) * (rCord + 0.004 * S)
        ], {
            role: 'tassel_chain',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const drOut = rTasselOut - (rCord + 0.004 * S);
        const sx = Math.sin(tasselAng);
        const sz = Math.cos(tasselAng);
        const tasselPts = [
            [0, 0, 0],
            [sx * drOut * 0.65, -tasselLen * 0.28, sz * drOut * 0.65],
            [sx * drOut, -tasselLen * 0.62, sz * drOut],
            [sx * (drOut + 0.006 * S), -tasselLen, sz * (drOut + 0.006 * S)]
        ];
        makeSkinnedTube('flask_silk_tassel', tasselPts, [0.0045 * S, 0.005 * S, 0.013 * S, 0.016 * S], matCord, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            tubularSeg: 12,
            radialSeg: 8
        });
    }

    if (hasOchokoAndTray) {
        const trayBodyGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.004 * S, { upAxis: '+y' });
        const trayMesh = makeMesh('sake_lacquer_tray', trayBodyGeo, matTray);
        trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
        animGroup.add(markNamedPart(trayMesh));
        trayBodyGeo.dispose();

        const footBoxGeo = makeRoundedBox(0.052 * S, L.trayFootH + 0.005 * S, 0.044 * S, 0.004 * S, 2, 2.3);
        const fx = L.trayW * 0.5 - 0.048 * S;
        const fz = L.trayD * 0.5 - 0.042 * S;
        for (const [idx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
            const tFoot = makeMesh(`sake_tray_foot_${idx}`, footBoxGeo, matTray);
            tFoot.position.set(sx * fx, (L.trayFootH + 0.005 * S) * 0.5, sz * fz);
            animGroup.add(tFoot);
        }
        footBoxGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.trayH + 0.004 * S, 0.030 * S, 0.004 * S, 2, 2.3));
        const cx = L.trayW * 0.5 - 0.009 * S;
        const cz = L.trayD * 0.5 - 0.009 * S;
        for (const [idx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
            const bracket = makeMesh(`sake_tray_corner_${idx}`, cornerGeo, matBrass);
            bracket.position.set(sx * cx, L.trayFootH + L.trayH * 0.5, sz * cz);
            animGroup.add(bracket);
        }
        cornerGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const hx = sgn * (L.trayW * 0.5 - 0.004 * S);
            const hOut = sgn * (L.trayW * 0.5 + 0.022 * S);
            const hy = L.trayFootH + L.trayH * 0.56;
            const handleGeo = makeTaperedTube([
                [hx, hy, -0.046 * S],
                [hOut, hy + 0.008 * S, -0.032 * S],
                [hOut, hy + 0.008 * S, 0.032 * S],
                [hx, hy, 0.046 * S]
            ], 0.0065 * S, 12, 6);
            animGroup.add(makeMesh(`sake_tray_handle_${side}`, handleGeo, matBrass));
            handleGeo.dispose();
        }

        const cupGroup = makeGroup('ochoko_cup_group');
        cupGroup.position.set(L.cupX, L.trayFloorY - 0.002 * S, L.cupZ);
        animGroup.add(cupGroup);

        const cupFootGeo = makeLatheProfile([
            [0, 0],
            [L.rCup * 0.54, 0],
            [L.rCup * 0.58, 0.006 * S],
            [L.rCup * 0.52, 0.012 * S],
            [0, 0.012 * S]
        ], 16);
        cupGroup.add(makeMesh('ochoko_cup_foot', cupFootGeo, matClay));
        cupFootGeo.dispose();

        const cupBodyGeo = makeLatheProfile([
            [0, 0.010 * S],
            [L.rCup * 0.54, 0.010 * S],
            [L.rCup * 0.88, L.cupH * 0.45],
            [L.rCup, L.cupH],
            [L.rCup * 0.84, L.cupH],
            [L.rCup * 0.72, L.cupH * 0.42],
            [0, 0.018 * S]
        ], 18);
        cupGroup.add(markNamedPart(makeMesh('ochoko_cup_body', cupBodyGeo, matCeramic)));
        cupBodyGeo.dispose();

        const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCup * 0.84, L.cupH - 0.003 * S],
            [L.rCup + 0.003 * S, L.cupH - 0.002 * S],
            [L.rCup + 0.003 * S, L.cupH + 0.004 * S],
            [L.rCup * 0.84, L.cupH + 0.004 * S]
        ], 16));
        cupGroup.add(makeMesh('ochoko_cup_gold_rim', cupRimGeo, matBrass));
        cupRimGeo.dispose();

        const sakeMeniscusGeo = makeLatheProfile([
            [0, 0.020 * S],
            [L.rCup * 0.78, L.cupH * 0.74],
            [L.rCup * 0.80, L.cupH * 0.78],
            [0, L.cupH * 0.76]
        ], 16);
        cupGroup.add(markNamedPart(makeMesh('ochoko_sake_liquid', sakeMeniscusGeo, matSake)));
        sakeMeniscusGeo.dispose();

        addSocket('cup_slot', animGroup, [L.cupX, L.trayFloorY, L.cupZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('pickup_center', animGroup, [L.flaskX, L.flaskBaseY + L.bodyH * 0.5, L.flaskZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_sake_flask_main',
        type: hasOchokoAndTray ? 'box' : 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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