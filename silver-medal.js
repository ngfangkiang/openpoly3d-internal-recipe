// Asset: silver_medal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi collectible silver medal with embossed twin-face medallions, draped grosgrain ribbon,
// optional sculpted silver laurel wreath, and optional walnut-and-silver collector easel plinth.

export const meta = {
    id: 'silver_medal',
    name: 'Silver Medal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'achievement_award'],
    sceneTags: ['medal', 'silver', 'award', 'trophy', 'pickup', 'collectible', 'reward', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ribbonStyle: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_velvet', 'emerald_crest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        medallionDiameter: { type: 'number', group: 'proportion', default: 0.26, min: 0.21, max: 0.32, step: 0.01 },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Silver Medal',
            values: { ribbonStyle: 'royal_blue', accentColor: '', medallionDiameter: 0.26, hasLaurelWreath: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Award Medal',
            values: { ribbonStyle: 'emerald_crest', accentColor: '', medallionDiameter: 0.21, hasLaurelWreath: false, hasDisplayStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Championship Medal',
            values: { ribbonStyle: 'crimson_velvet', accentColor: '', medallionDiameter: 0.32, hasLaurelWreath: true, hasDisplayStand: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Night Crest',
            values: { ribbonStyle: 'royal_blue', accentColor: '#00E5FF', medallionDiameter: 0.27, hasLaurelWreath: true, hasDisplayStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Crimson Showcase',
            values: { ribbonStyle: 'crimson_velvet', accentColor: '#8FD3F4', medallionDiameter: 0.28, hasLaurelWreath: false, hasDisplayStand: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gold_medal', 'bronze_medal', 'champion_laurel_trophy', 'star_rank_coin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ribbonStyle = pick(options.ribbonStyle, ['royal_blue', 'crimson_velvet', 'emerald_crest'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const medallionDiameter = clamp(options.medallionDiameter, 0.21, 0.32, 0.26);
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ribbonStyle, accentColor, medallionDiameter, hasLaurelWreath, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasLaurelWreath ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_blue: { ribbon: '#2F6FD6', stripe: '#EBF2FA', gem: '#64D2FF', wood: '#5E3E26' },
        crimson_velvet: { ribbon: '#C93B4B', stripe: '#FFF4E6', gem: '#FF6B8B', wood: '#543522' },
        emerald_crest: { ribbon: '#2E8058', stripe: '#EEF7F1', gem: '#52F2B8', wood: '#66452B' }
    };
    const pal = PALETTES[ribbonStyle] || PALETTES.royal_blue;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rDisc = (medallionDiameter * 0.5) * S;
    const plinthH = hasDisplayStand ? 0.056 * S : 0;
    const discCenterY = hasDisplayStand ? plinthH + rDisc + 0.018 * S : rDisc + 0.006 * S;

    const L = strictLayout({
        S,
        rDisc,
        rBoss: rDisc * 0.72,
        rimHalfT: 0.022 * S,
        fieldHalfT: 0.014 * S,
        bossDepth: 0.012 * S,
        plinthH,
        plinthW: Math.max(0.24 * S, rDisc * 2.15),
        plinthD: 0.145 * S,
        discCenterY,
        crestY: discCenterY + rDisc * 0.84,
        bailY: discCenterY + rDisc + 0.018 * S,
        claspY: discCenterY + rDisc + 0.048 * S,
        claspW: rDisc * 0.92,
        ribbonTopY: discCenterY + rDisc + 0.215 * S,
        rGem: 0.018 * S
    });

    const matSilver = makeMat('mat_silver_body', 'primary_surface', {
        color: '#CFD8E3', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.32, aoAxis: 'y'
    });
    const matSilverTrim = makeMat('mat_silver_trim', 'metal_hardware', {
        color: '#E7EFF8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.40
    });
    const matSilverRecess = makeMat('mat_silver_recess', 'secondary_trim', {
        color: '#8895A6', roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matRibbon = makeMat('mat_medal_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_ribbon_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: '#253147', roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_crest_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.20, hdrClearcoat: 0.70,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_medal_front_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        const grad = ctx.createRadialGradient(cx - rad * 0.2, cy - rad * 0.22, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#F5F9FD');
        grad.addColorStop(0.58, '#C8D3E0');
        grad.addColorStop(1, '#8D9AA8');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 4;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.34, cy + Math.sin(a) * rad * 0.34);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
            ctx.stroke();
        }

        ctx.strokeStyle = '#627082';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#4A5768';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rad * 0.24 : rad * 0.11;
            const px = cx + Math.cos(a) * rr;
            const py = cy - rad * 0.34 + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B3645';
        ctx.font = 'bold 170px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2', cx, cy + rad * 0.14, rad * 1.15);

        ctx.fillStyle = '#526072';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SILVER RANK', cx, cy + rad * 0.60, rad * 1.25);
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.42 });

    const backDecalMat = makeCanvasDecal('mat_medal_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        grad.addColorStop(0, '#DFE7F0');
        grad.addColorStop(1, '#9AA7B6');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#586575';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#364354';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2ND PLACE', cx, cy - rad * 0.22, rad * 1.35);

        ctx.fillStyle = '#505E70';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STERLING · 925', cx, cy + rad * 0.08, rad * 1.35);

        ctx.fillStyle = '#627082';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HONOR & MERIT', cx, cy + rad * 0.36, rad * 1.30);
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.38 });

    const plaqueDecalMat = makeCanvasDecal('mat_plinth_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D7E0EB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E6D7F';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#253142';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SILVER MEDAL · II', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ribbonStyle] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_medal_ribbon) matByName.mat_medal_ribbon.color.set(p.ribbon);
        if (matByName.mat_ribbon_stripe) matByName.mat_ribbon_stripe.color.set(p.stripe);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_crest_gem) {
            matByName.mat_crest_gem.color.set(g);
            setDayEmissive(matByName.mat_crest_gem, g, 0.22);
            setNightEmissive(matByName.mat_crest_gem, g, 1.40);
        }
    });

    // ---- 1. Primary Medallion Disc & Stepped Rim ----
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.fieldHalfT],
        [L.rDisc * 0.78, -L.fieldHalfT],
        [L.rDisc * 0.84, -L.rimHalfT],
        [L.rDisc * 0.96, -L.rimHalfT],
        [L.rDisc, -L.rimHalfT * 0.55],
        [L.rDisc * 0.985, 0],
        [L.rDisc, L.rimHalfT * 0.55],
        [L.rDisc * 0.96, L.rimHalfT],
        [L.rDisc * 0.84, L.rimHalfT],
        [L.rDisc * 0.78, L.fieldHalfT],
        [0, L.fieldHalfT]
    ], 32));
    const discMesh = markNamedPart(makeMesh('medal_disc_body', discGeo, matSilver));
    discMesh.position.set(0, L.discCenterY, 0);
    discMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(discMesh);
    discGeo.dispose();

    const outerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDisc * 0.85, -L.rimHalfT - 0.004 * S],
        [L.rDisc * 0.94, -L.rimHalfT - 0.004 * S],
        [L.rDisc * 0.94, -L.rimHalfT + 0.004 * S],
        [L.rDisc * 0.85, -L.rimHalfT + 0.004 * S]
    ], 28));
    const rimFront = makeMesh('medal_front_bezel_ring', outerRingGeo, matSilverTrim);
    rimFront.position.set(0, L.discCenterY, 0);
    rimFront.rotation.x = -Math.PI * 0.5;
    animGroup.add(rimFront);
    const rimBack = makeMesh('medal_back_bezel_ring', outerRingGeo, matSilverTrim);
    rimBack.position.set(0, L.discCenterY, 0);
    rimBack.rotation.x = Math.PI * 0.5;
    animGroup.add(rimBack);
    outerRingGeo.dispose();

    // ---- 2. Front & Back Flat Circular Bosses + Engraved Decals ----
    const bossPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        bossPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, L.bossDepth, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const frontBoss = markNamedPart(makeMesh('medal_front_boss', bossGeo, matSilverRecess));
    frontBoss.position.set(0, L.discCenterY, L.fieldHalfT - 0.002 * S);
    animGroup.add(frontBoss);

    const backBoss = markNamedPart(makeMesh('medal_back_boss', bossGeo, matSilverRecess));
    backBoss.position.set(0, L.discCenterY, -(L.fieldHalfT - 0.002 * S));
    animGroup.add(backBoss);
    bossGeo.dispose();

    const decalD = L.rBoss * 1.76;
    mountSurfaceDecal('medal_front_emblem_decal', frontBoss, frontDecalMat, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('medal_back_hallmark_decal', backBoss, backDecalMat, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. Perimeter Bezel Rivets (8-point Chunky Hardware) ----
    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        if (i === 2) continue; // Keep 12-o'clock clear for crest gem
        const a = (i * Math.PI) * 0.25;
        const rStud = L.rDisc * 0.895;
        const sx = Math.cos(a) * rStud;
        const sy = L.discCenterY + Math.sin(a) * rStud;
        const studF = makeMesh(`medal_rim_stud_f_${i + 1}`, studGeo, matSilverTrim);
        studF.position.set(sx, sy, L.rimHalfT + 0.002 * S);
        animGroup.add(studF);
        const studB = makeMesh(`medal_rim_stud_b_${i + 1}`, studGeo, matSilverTrim);
        studB.position.set(sx, sy, -(L.rimHalfT + 0.002 * S));
        animGroup.add(studB);
    }
    studGeo.dispose();

    // ---- 4. Top Crest Mount & Energy Core Pivot ----
    const crestBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, L.rimHalfT * 2.15, 0.009 * S, 2, 2.4));
    const crestBezel = markNamedPart(makeMesh('medal_crest_bezel', crestBezelGeo, matSilverTrim));
    crestBezel.position.set(0, L.crestY, 0);
    animGroup.add(crestBezel);
    crestBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crestY, L.rimHalfT + 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.95, 1.15, 0.55);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('medal_crest_gem', gemGeo, matGem)));
    gemGeo.dispose();

    // ---- 5. Suspension Bail Ring, Clasp Bar & Folded Grosgrain Ribbon ----
    const bailGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.024 * S, 0.0075 * S, 8, 18));
    const bailMesh = markNamedPart(makeMesh('medal_bail_ring', bailGeo, matSilverTrim));
    bailMesh.position.set(0, L.bailY, 0);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.claspW, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.3));
    const claspMesh = markNamedPart(makeMesh('medal_clasp_bar', claspGeo, matSilver));
    claspMesh.position.set(0, L.claspY, 0);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]
    ], 12));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cap = makeMesh(`medal_clasp_cap_${side}`, capGeo, matSilverTrim);
        cap.position.set(sgn * L.claspW * 0.48, L.claspY, 0);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(cap);
    }
    capGeo.dispose();

    const collarGeo = makeRoundedBox(L.claspW * 0.78, 0.032 * S, 0.020 * S, 0.006 * S, 2, 2.3);
    const collarMesh = makeMesh('medal_ribbon_collar', collarGeo, matRibbon);
    collarMesh.position.set(0, L.claspY + 0.016 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rHalfW = L.claspW * 0.34;
    const ribbonPts = [
        [-rHalfW * 0.72, L.claspY + 0.012 * S, 0.004 * S],
        [-rHalfW * 1.18, L.claspY + 0.088 * S, 0.002 * S],
        [-rHalfW * 0.92, L.ribbonTopY - 0.016 * S, -0.018 * S],
        [0, L.ribbonTopY, -0.032 * S],
        [rHalfW * 0.92, L.ribbonTopY - 0.016 * S, -0.018 * S],
        [rHalfW * 1.18, L.claspY + 0.088 * S, 0.002 * S],
        [rHalfW * 0.72, L.claspY + 0.012 * S, 0.004 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, 0.028 * S, 24, 8, { profile: 'strap', aspect: 0.22, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('medal_ribbon_loop', ribbonGeo, matRibbon)));
    ribbonGeo.dispose();

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const stripePts = [
            [sgn * rHalfW * 0.52, L.claspY + 0.018 * S, 0.009 * S],
            [sgn * rHalfW * 0.98, L.claspY + 0.088 * S, 0.007 * S],
            [sgn * rHalfW * 0.76, L.ribbonTopY - 0.020 * S, -0.012 * S]
        ];
        const stripeGeo = makeTaperedTube(stripePts, 0.0065 * S, 12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`medal_ribbon_stripe_${side}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    // ---- 6. Optional Structure: Sculpted Silver Laurel Wreath ----
    if (hasLaurelWreath) {
        const leafPts = [
            [0, -0.016 * S], [0.012 * S, -0.004 * S], [0.009 * S, 0.014 * S],
            [0, 0.026 * S], [-0.009 * S, 0.014 * S], [-0.012 * S, -0.004 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
        const rWreath = L.rDisc + 0.014 * S;

        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const stemPts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const ang = -Math.PI * 0.44 + u * Math.PI * 0.78;
                stemPts.push([sgn * Math.cos(ang) * rWreath, L.discCenterY + Math.sin(ang) * rWreath, 0]);
            }
            const stemGeo = makeTaperedTube(stemPts, [0.0075 * S, 0.0065 * S, 0.005 * S], 14, 6);
            animGroup.add(markNamedPart(makeMesh(`medal_laurel_stem_${side}`, stemGeo, matSilverTrim)));
            stemGeo.dispose();

            for (let k = 1; k <= 5; k++) {
                const u = k / 6;
                const ang = -Math.PI * 0.40 + u * Math.PI * 0.72;
                const leaf = makeMesh(`medal_laurel_leaf_${side}_${k}`, leafGeo, matSilverTrim);
                const jitter = (rand() - 0.5) * 0.08;
                leaf.position.set(
                    sgn * Math.cos(ang) * (rWreath + 0.008 * S),
                    L.discCenterY + Math.sin(ang) * (rWreath + 0.008 * S),
                    0.004 * S
                );
                leaf.rotation.set(0.14 + jitter, -sgn * 0.22, sgn * (ang - Math.PI * 0.28 + jitter));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.3));
        const knot = makeMesh('medal_laurel_bow_knot', knotGeo, matSilver);
        knot.position.set(0, L.discCenterY - rWreath + 0.006 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();
    }

    // ---- 7. Optional Structure: Collector's Walnut & Silver Display Stand ----
    if (hasDisplayStand) {
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.72, L.plinthD, 0.010 * S, 2, 2.4));
        const baseMesh = markNamedPart(makeMesh('stand_plinth_base', baseGeo, matWood));
        baseMesh.position.set(0, L.plinthH * 0.36, -0.012 * S);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, L.plinthH * 0.36, L.plinthD * 0.84, 0.007 * S, 2, 2.3));
        const deckMesh = makeMesh('stand_velvet_deck', deckGeo, matVelvet);
        deckMesh.position.set(0, L.plinthH * 0.84, -0.012 * S);
        animGroup.add(deckMesh);
        deckGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.56, L.plinthH * 0.44, 0.010 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matSilverTrim));
        plaqueMesh.position.set(0, L.plinthH * 0.38, L.plinthD * 0.5 - 0.006 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_plaque_text_decal', plaqueMesh, plaqueDecalMat, [L.plinthW * 0.52, L.plinthH * 0.38], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.042 * S, 0.036 * S, 0.006 * S, 2, 2.3));
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const prong = makeMesh(`stand_cradle_prong_${side}`, prongGeo, matSilverTrim);
            prong.position.set(sgn * L.rDisc * 0.46, L.plinthH + 0.016 * S, 0.004 * S);
            prong.rotation.z = -sgn * 0.24;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        makeStrutBetween(
            'stand_rear_easel_strut',
            [0, L.plinthH * 0.82, -L.plinthD * 0.38],
            [0, L.discCenterY - L.rDisc * 0.24, -L.rimHalfT + 0.004 * S],
            [0.011 * S, 0.009 * S],
            matSilver,
            { embed: 0.012 * S, parent: animGroup }
        );
    }

    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_silver_medal_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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