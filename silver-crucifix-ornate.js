// Asset: silver_crucifix_ornate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center
// Primary: Sterling Silver Gothic Cross & Stepped Altar Plinth | Focal: Faceted Relic Core & Pierced Sunburst Halo

export const meta = {
    id: 'silver_crucifix_ornate',
    name: 'Ornate Silver Crucifix',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'holy_relic', 'altar_artifact'],
    sceneTags: ['crucifix', 'silver', 'ornate', 'relic', 'gothic', 'paladin', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'sterling_gilt', options: ['sterling_gilt', 'antiqued_pewter', 'sanctified_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasHaloFiligree: { type: 'boolean', group: 'structure', default: true },
        hasAltarPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Silver Relic', values: { finish: 'sterling_gilt', accentColor: '', armSpan: 1.0, hasHaloFiligree: true, hasAltarPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handheld Hunter Cross', values: { finish: 'antiqued_pewter', accentColor: '', armSpan: 0.85, hasHaloFiligree: false, hasAltarPlinth: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Basilica Crucifix', values: { finish: 'sterling_gilt', accentColor: '#FF9E2C', armSpan: 1.20, hasHaloFiligree: true, hasAltarPlinth: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Sanctum Vigil', values: { finish: 'sterling_gilt', accentColor: '#00E5FF', armSpan: 1.05, hasHaloFiligree: true, hasAltarPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Reliquary Cross', values: { finish: 'sanctified_ivory', accentColor: '#FF3B6B', armSpan: 0.95, hasHaloFiligree: false, hasAltarPlinth: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gilded_holy_water_flask', 'gothic_silver_censer', 'velvet_reliquary_box', 'sanctuary_wax_candelabra'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['sterling_gilt', 'antiqued_pewter', 'sanctified_ivory'], 'sterling_gilt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.82, 1.22, 1.0);
    const hasHaloFiligree = options.hasHaloFiligree !== undefined ? Boolean(options.hasHaloFiligree) : true;
    const hasAltarPlinth = options.hasAltarPlinth !== undefined ? Boolean(options.hasAltarPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, armSpan, hasHaloFiligree, hasAltarPlinth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        sterling_gilt: { silver: '#D2DAE4', gilt: '#D4A24C', dark: '#424B57', velvet: '#7E1E2E', wood: '#4D311E', gem: '#FF3B6B' },
        antiqued_pewter: { silver: '#9BA4B0', gilt: '#B68A45', dark: '#343B44', velvet: '#2C3B57', wood: '#3E2A1E', gem: '#2F81F7' },
        sanctified_ivory: { silver: '#EAE4D8', gilt: '#E2B454', dark: '#544D46', velvet: '#6B223C', wood: '#5C3B24', gem: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.sterling_gilt;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasAltarPlinth ? 0.096 * S : 0.048 * S;
    const stemBaseY = plinthH - 0.010 * S;
    const stemH = 0.395 * S;
    const barW = 0.046 * S;
    const barD = 0.032 * S;
    const armHalfW = 0.132 * S * armSpan;

    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.118 * S,
        rPlinthMid: 0.096 * S,
        rPlinthTop: 0.072 * S,
        rPommel: 0.038 * S,
        stemBaseY,
        stemH,
        stemTopY: stemBaseY + stemH,
        crossCenterY: stemBaseY + stemH * 0.66,
        barW,
        barD,
        armBarW: barW * 0.94,
        armBarD: barD - 0.008 * S,
        armHalfW,
        rGrip: barW * 0.56,
        gripBotY: stemBaseY + 0.022 * S,
        gripTopY: stemBaseY + 0.128 * S,
        rMedallion: 0.046 * S,
        rGem: 0.024 * S,
        rHalo: armHalfW * 0.56
    });

    const matSilver = makeMat('mat_crucifix_silver', 'primary_surface', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoMode: 'cool'
    });
    const matGilt = makeMat('mat_crucifix_gilt', 'secondary_trim', {
        color: pal.gilt, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'warm'
    });
    const matDark = makeMat('mat_crucifix_niello', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.78,
        microKind: 'metal', aoMode: 'cool'
    });
    const matVelvet = makeMat('mat_crucifix_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_crucifix_walnut', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matGem = makeMat('mat_crucifix_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_crucifix_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E4B858';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E4B858';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.20, cy + Math.sin(a) * r * 0.20);
            ctx.lineTo(cx + Math.cos(a - 0.12) * r * 0.45, cy + Math.sin(a - 0.12) * r * 0.45);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a + 0.12) * r * 0.45, cy + Math.sin(a + 0.12) * r * 0.45);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#F5E7C8';
        ctx.fillRect(cx - w * 0.045, cy - h * 0.22, w * 0.09, h * 0.44);
        ctx.fillRect(cx - w * 0.16, cy - h * 0.075, w * 0.32, h * 0.09);

        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.03, w * 0.028, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.44 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.sterling_gilt;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_crucifix_silver) matByName.mat_crucifix_silver.color.set(p.silver);
        if (matByName.mat_crucifix_gilt) matByName.mat_crucifix_gilt.color.set(p.gilt);
        if (matByName.mat_crucifix_niello) matByName.mat_crucifix_niello.color.set(p.dark);
        if (matByName.mat_crucifix_velvet) matByName.mat_crucifix_velvet.color.set(p.velvet);
        if (matByName.mat_crucifix_walnut) matByName.mat_crucifix_walnut.color.set(p.wood);
        if (matByName.mat_crucifix_gem) {
            matByName.mat_crucifix_gem.color.set(g);
            setDayEmissive(matByName.mat_crucifix_gem, g, 0.35);
            setNightEmissive(matByName.mat_crucifix_gem, g, 1.45);
        }
    });

    if (hasAltarPlinth) {
        const plinthFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, 0.020 * S],
            [L.rPlinthBot * 0.84, 0.028 * S], [0, 0.028 * S]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('crucifix_plinth_base', plinthFootGeo, matSilver)));
        plinthFootGeo.dispose();

        const plinthWoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.022 * S], [L.rPlinthMid, 0.022 * S], [L.rPlinthMid * 0.92, 0.064 * S],
            [L.rPlinthMid * 0.82, 0.070 * S], [0, 0.070 * S]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('crucifix_plinth_wood', plinthWoodGeo, matWood)));
        plinthWoodGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, 0.064 * S], [L.rPlinthTop, 0.066 * S], [L.rPlinthTop * 0.94, 0.082 * S],
            [L.rPlinthTop * 0.62, 0.090 * S], [0, 0.092 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('crucifix_velvet_cushion', cushionGeo, matVelvet)));
        cushionGeo.dispose();

        const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.082 * S], [L.barW * 0.92, 0.082 * S], [L.barW * 0.82, L.plinthH + 0.008 * S],
            [L.barW * 0.66, L.plinthH + 0.014 * S], [0, L.plinthH + 0.014 * S]
        ], 8));
        animGroup.add(makeMesh('crucifix_plinth_collar', plinthCollarGeo, matGilt));
        plinthCollarGeo.dispose();

        const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.032 * S, 0.006 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const paw = makeMesh(`crucifix_plinth_foot_${i + 1}`, pawGeo, matGilt);
            paw.position.set(Math.cos(ang) * L.rPlinthBot * 0.88, 0.010 * S, Math.sin(ang) * L.rPlinthBot * 0.88);
            paw.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(paw);
        }
        pawGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.2));
        const plaqueMesh = makeMesh('crucifix_plinth_plaque', plaqueGeo, matGilt);
        plaqueMesh.position.set(0, 0.046 * S, L.rPlinthMid * 0.89);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('crucifix_plinth_seal_decal', plaqueMesh, matSealDecal, [0.026 * S, 0.026 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPommel * 0.52, 0.002 * S], [L.rPommel, 0.022 * S],
            [L.rPommel * 0.88, 0.040 * S], [L.barW * 0.62, L.plinthH + 0.008 * S], [0, L.plinthH + 0.008 * S]
        ], 10));
        animGroup.add(markNamedPart(makeMesh('crucifix_pommel_base', pommelGeo, matSilver)));
        pommelGeo.dispose();

        const pommelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH - 0.006 * S], [L.rPommel * 0.96, L.plinthH - 0.004 * S],
            [L.rPommel * 0.96, L.plinthH + 0.006 * S], [0, L.plinthH + 0.008 * S]
        ], 12));
        animGroup.add(makeMesh('crucifix_pommel_collar', pommelRingGeo, matGilt));
        pommelRingGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`crucifix_pommel_stud_${i + 1}`, studGeo, matGilt);
            stud.position.set(Math.cos(a) * L.rPommel * 0.94, 0.022 * S, Math.sin(a) * L.rPommel * 0.94);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.stemH, L.barD, 0.007 * S, 2, 2.35));
    const stemMesh = markNamedPart(makeMesh('crucifix_stem_body', stemGeo, matSilver));
    stemMesh.position.set(0, L.stemBaseY + L.stemH * 0.5, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armHalfW * 2, L.armBarW, L.armBarD, 0.006 * S, 2, 2.35));
    const armMesh = markNamedPart(makeMesh('crucifix_crossbar_body', armGeo, matSilver));
    armMesh.position.set(0, L.crossCenterY, 0);
    animGroup.add(armMesh);
    armGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, L.gripBotY], [L.rGrip, L.gripBotY + 0.008 * S],
        [L.rGrip * 1.04, (L.gripBotY + L.gripTopY) * 0.5],
        [L.rGrip, L.gripTopY - 0.008 * S], [0, L.gripTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('crucifix_velvet_grip', gripGeo, matVelvet)));
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, L.gripBotY + 0.008 * S, L.gripTopY - 0.008 * S, {
        turns: 2.5, samples: 40, width: 0.0075 * S, thickness: 0.003 * S, embed: 0.001 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('crucifix_grip_spiral_wrap', wrapGeo, matGilt));
    wrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rGrip * 1.16, -0.006 * S], [L.rGrip * 1.16, 0.006 * S], [0, 0.008 * S]
    ], 12));
    for (const [tag, fy] of [['bot', L.gripBotY], ['top', L.gripTopY]]) {
        const fer = makeMesh(`crucifix_grip_ferrule_${tag}`, ferruleGeo, matGilt);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    const stemInlayLen = L.stemH - 0.145 * S;
    const stemInlayCenterY = L.gripTopY + stemInlayLen * 0.5 + 0.006 * S;
    const stemInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.42, stemInlayLen, 0.007 * S, 0.002 * S, 1, 2.2));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const inlay = makeMesh(`crucifix_stem_inlay_${tag}`, stemInlayGeo, matGilt);
        inlay.position.set(0, stemInlayCenterY, sz * (L.barD * 0.5 + 0.0015 * S));
        animGroup.add(inlay);
    }
    stemInlayGeo.dispose();

    const armInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armHalfW * 1.84, L.armBarW * 0.40, 0.007 * S, 0.002 * S, 1, 2.2));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const inlay = makeMesh(`crucifix_arm_inlay_${tag}`, armInlayGeo, matGilt);
        inlay.position.set(0, L.crossCenterY, sz * (L.armBarD * 0.5 + 0.0015 * S));
        animGroup.add(inlay);
    }
    armInlayGeo.dispose();

    const flankGeo = makeRoundedBox(0.006 * S, stemInlayLen * 0.88, L.barD * 0.44, 0.0015 * S, 1, 2.1);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const flank = makeMesh(`crucifix_stem_niello_${tag}`, flankGeo, matDark);
        flank.position.set(sx * (L.barW * 0.5 + 0.001 * S), stemInlayCenterY, 0);
        animGroup.add(flank);
    }
    flankGeo.dispose();

    const finialCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 1.24, 0.018 * S, L.barD * 1.22, 0.004 * S, 2, 2.3));
    const finialTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.022 * S, 0.018 * S],
        [0.014 * S, 0.036 * S], [0.004 * S, 0.048 * S], [0, 0.052 * S]
    ], 10));
    const lobeGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.82, seed: 17 });
    const tipBeadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    const FINIAL_SPEC = [
        { tag: 'top', pos: [0, L.stemTopY - 0.004 * S, 0], rotZ: 0 },
        { tag: 'left', pos: [L.armHalfW - 0.004 * S, L.crossCenterY, 0], rotZ: -Math.PI * 0.5 },
        { tag: 'right', pos: [-L.armHalfW + 0.004 * S, L.crossCenterY, 0], rotZ: Math.PI * 0.5 }
    ];
    for (const f of FINIAL_SPEC) {
        const fg = new THREE.Group();
        fg.name = `crucifix_finial_${f.tag}`;
        fg.position.set(f.pos[0], f.pos[1], f.pos[2]);
        fg.rotation.z = f.rotZ;

        const collar = makeMesh(`crucifix_finial_collar_${f.tag}`, finialCollarGeo, matGilt);
        collar.position.set(0, 0.004 * S, 0);
        fg.add(collar);

        const tip = makeMesh(`crucifix_finial_tip_${f.tag}`, finialTipGeo, matSilver);
        tip.position.set(0, 0.008 * S, 0);
        fg.add(tip);

        for (const [sTag, sx] of [['a', 1], ['b', -1]]) {
            const lobe = makeMesh(`crucifix_finial_lobe_${f.tag}_${sTag}`, lobeGeo, matSilver);
            lobe.position.set(sx * 0.020 * S, 0.022 * S, 0);
            fg.add(lobe);
        }

        const bead = makeMesh(`crucifix_finial_bead_${f.tag}`, tipBeadGeo, matGilt);
        bead.position.set(0, 0.058 * S, 0);
        fg.add(bead);

        animGroup.add(fg);
    }
    finialCollarGeo.dispose();
    finialTipGeo.dispose();
    lobeGeo.dispose();
    tipBeadGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0.002 * S], [L.rMedallion * 1.06, 0.012 * S],
        [L.rMedallion * 0.86, 0.022 * S], [L.rMedallion * 0.68, 0.018 * S], [0, 0.016 * S]
    ], 16));
    const frontBezel = markNamedPart(makeMesh('crucifix_center_bezel_f', bezelGeo, matGilt));
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, L.crossCenterY, L.barD * 0.5 - 0.004 * S);
    animGroup.add(frontBezel);

    const rearBezel = markNamedPart(makeMesh('crucifix_center_bezel_b', bezelGeo, matDark));
    rearBezel.rotation.x = -Math.PI * 0.5;
    rearBezel.position.set(0, L.crossCenterY, -(L.barD * 0.5 - 0.004 * S));
    animGroup.add(rearBezel);
    bezelGeo.dispose();

    const rearSealGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 0.72, 0], [L.rMedallion * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const rearSealMesh = makeMesh('crucifix_rear_seal_disc', rearSealGeo, matSilver);
    rearSealMesh.rotation.x = -Math.PI * 0.5;
    rearSealMesh.position.set(0, L.crossCenterY, -(L.barD * 0.5 + 0.012 * S));
    animGroup.add(rearSealMesh);
    rearSealGeo.dispose();

    mountSurfaceDecal('crucifix_rear_seal_decal', rearSealMesh, matSealDecal, [L.rMedallion * 1.18, L.rMedallion * 1.18], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.2));
    for (const [tag, sy] of [['hinge', 1], ['latch', -1]]) {
        const clasp = makeMesh(`crucifix_rear_${tag}`, claspGeo, matGilt);
        clasp.position.set(0, L.crossCenterY + sy * (L.rMedallion * 0.94), -(L.barD * 0.5 + 0.006 * S));
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.020 * S, 0.014 * S, 0.0025 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`crucifix_gem_claw_${i + 1}`, clawGeo, matSilver);
        claw.position.set(Math.cos(a) * L.rGem * 1.16, L.crossCenterY + Math.sin(a) * L.rGem * 1.16, L.barD * 0.5 + 0.014 * S);
        claw.rotation.z = a - Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crossCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });

    const gemGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rGem, 0.004 * S], [L.rGem * 0.72, 0.016 * S], [0, 0.020 * S]
    ], 8));
    const frontGem = markNamedPart(makeMesh('crucifix_relic_gem', gemGeo, matGem, false));
    frontGem.rotation.x = Math.PI * 0.5;
    frontGem.position.set(0, 0, L.barD * 0.5 + 0.008 * S);
    corePivot.add(frontGem);
    gemGeo.dispose();

    if (hasHaloFiligree) {
        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, L.crossCenterY + Math.sin(a) * L.rHalo, 0]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0075 * S, 36, 8, { closed: true, profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('crucifix_nimbus_halo', haloGeo, matGilt)));
        haloGeo.dispose();

        const rayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.055 * S], [0, 0.088 * S]
        ], 6));
        const rayBeadGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(a), s = Math.sin(a);

            const ray = makeMesh(`crucifix_sunburst_ray_${i + 1}`, rayGeo, matGilt);
            ray.position.set(c * (L.rMedallion * 0.75), L.crossCenterY + s * (L.rMedallion * 0.75), 0);
            ray.rotation.z = a - Math.PI * 0.5;
            animGroup.add(ray);

            const rBead = makeMesh(`crucifix_halo_bead_${i + 1}`, rayBeadGeo, matSilver);
            rBead.position.set(c * (L.rHalo + 0.012 * S), L.crossCenterY + s * (L.rHalo + 0.012 * S), 0);
            animGroup.add(rBead);

            const sx = c > 0 ? 1 : -1;
            const sy = s > 0 ? 1 : -1;
            const scrollPts = [
                [sx * (L.barW * 0.38), L.crossCenterY + sy * (L.rHalo * 0.82), 0],
                [sx * (L.rHalo * 0.42), L.crossCenterY + sy * (L.rHalo * 0.62), 0],
                [sx * (L.rHalo * 0.62), L.crossCenterY + sy * (L.rHalo * 0.42), 0],
                [sx * (L.rHalo * 0.82), L.crossCenterY + sy * (L.armBarW * 0.38), 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.0055 * S, 0.0065 * S, 0.0065 * S, 0.0055 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`crucifix_filigree_scroll_${i + 1}`, scrollGeo, matSilver));
            scrollGeo.dispose();
        }
        rayGeo.dispose();
        rayBeadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.crossCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crucifix_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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