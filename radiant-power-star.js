// Asset: radiant_power_star | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi collectible 5-point Power Star with faceted crown gem, glossy eyes,
// optional brass-and-velvet display plinth, and tilt-offset orbiting astral halo ring.

export const meta = {
    id: 'radiant_power_star',
    name: 'Radiant Power Star',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff'],
    sceneTags: ['star', 'powerup', 'pickup', 'collectible', 'relic', 'golden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pointSharpness: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.62, step: 0.06 },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Radiant Gold Star',
            values: { rarity: 'legendary', accentColor: '', pointSharpness: 0.48, hasHaloRing: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Star Token',
            values: { rarity: 'rare', accentColor: '', pointSharpness: 0.56, hasHaloRing: false, hasPedestal: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Star',
            values: { rarity: 'legendary', accentColor: '', pointSharpness: 0.42, hasHaloRing: true, hasPedestal: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Astral Night Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', pointSharpness: 0.46, hasHaloRing: true, hasPedestal: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Plump Ruby Trophy',
            values: { rarity: 'epic', accentColor: '#FF3B6B', pointSharpness: 0.58, hasHaloRing: false, hasPedestal: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'heart_health_crystal', 'mystery_lucky_cube', 'wing_speed_emblem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pointSharpness = clamp(options.pointSharpness, 0.38, 0.62, 0.48);
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, pointSharpness, hasHaloRing, hasPedestal, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { primary: '#5AC8FA', trim: '#B8C4D0', velvet: '#2F4878', glow: '#00E5FF', blush: '#FF9EB5' },
        epic: { primary: '#F5B841', trim: '#C6923A', velvet: '#5A3278', glow: '#FF3B6B', blush: '#FF8A80' },
        legendary: { primary: '#FFD147', trim: '#D4A24C', velvet: '#2F5FA8', glow: '#FF9E2C', blush: '#FF8A80' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuterBase = 0.21 * S;
    const rInnerBase = rOuterBase * pointSharpness;
    const plinthHBase = hasPedestal ? 0.072 * S : 0;
    const starDepthBase = 0.056 * S;
    const starBevelBase = 0.018 * S;
    const domeDepthBase = 0.018 * S;
    const domeBevelBase = 0.008 * S;

    const L = strictLayout({
        S,
        rOuter: rOuterBase,
        rInner: rInnerBase,
        starDepth: starDepthBase,
        starBevel: starBevelBase,
        domeDepth: domeDepthBase,
        domeBevel: domeBevelBase,
        zDomeOffset: starDepthBase * 0.5 + 0.010 * S,
        zFrontFace: starDepthBase * 0.5 + 0.010 * S + domeDepthBase * 0.5 + domeBevelBase,
        plinthH: plinthHBase,
        rPlinthBot: 0.145 * S,
        rPlinthTop: 0.112 * S,
        starCenterY: hasPedestal ? plinthHBase + rOuterBase * 0.94 : rOuterBase * 0.85,
        rEye: 0.017 * S,
        rBlush: 0.018 * S,
        rCrownGem: 0.024 * S,
        rBackBezel: 0.064 * S,
        rBackDecal: 0.052 * S,
        rHalo: rOuterBase + 0.044 * S,
        hasHaloRing,
        hasPedestal
    });

    const matStar = makeMat('mat_star_gold', 'primary_surface', {
        color: pal.primary, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.86,
        aoMode: 'warm', aoAxis: 'y', weathering: 'none'
    });
    const matTrim = makeMat('mat_star_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matVelvet = makeMat('mat_star_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_star_eye', 'secondary_trim', {
        color: '#1E232B', roughness: 0.10, metalness: 0.14
    });
    const matGlint = makeMat('mat_star_glint', 'primary_surface', {
        color: '#FFFDF7', roughness: 0.12, metalness: 0.02
    });
    const matBlush = makeMat('mat_star_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matCore = makeMat('mat_star_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_star_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#2A3342';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFD147';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rad * 0.64 : rad * 0.28;
            const px = cx + Math.cos(a) * rr;
            const py = cy - Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.34, metalness: 0.35, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_star_gold) matByName.mat_star_gold.color.set(p.primary);
        if (matByName.mat_star_trim) matByName.mat_star_trim.color.set(p.trim);
        if (matByName.mat_star_velvet) matByName.mat_star_velvet.color.set(p.velvet);
        if (matByName.mat_star_blush) matByName.mat_star_blush.color.set(p.blush);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(g);
            setDayEmissive(matByName.mat_star_core, g, 0.38);
            setNightEmissive(matByName.mat_star_core, g, 1.45);
        }
        if (matByName.mat_star_back_decal) {
            setDayEmissive(matByName.mat_star_back_decal, g, 0.12);
            setNightEmissive(matByName.mat_star_back_decal, g, 0.65);
        }
    });

    const makeStarPolygon = (rOut, rIn) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 12,
            spinAxis: 'y',
            bobAmpMeters: L.hasPedestal ? 0 : 0.025 * S,
            bobHz: 0.8
        }
    });

    const mainStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeStarPolygon(L.rOuter, L.rInner),
        L.starDepth, L.starBevel,
        { axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14 }
    ));
    corePivot.add(markNamedPart(makeMesh('star_body_main', mainStarGeo, matStar)));
    mainStarGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeStarPolygon(L.rOuter * 0.68, L.rInner * 0.72),
        L.domeDepth, L.domeBevel,
        { axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.10 }
    ));
    const frontDome = makeMesh('star_front_dome', domeGeo, matStar);
    frontDome.position.set(0, 0, L.zDomeOffset);
    corePivot.add(markNamedPart(frontDome));

    const backDome = makeMesh('star_back_dome', domeGeo, matStar);
    backDome.position.set(0, 0, -L.zDomeOffset);
    corePivot.add(markNamedPart(backDome));
    domeGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.022 * S, -0.014 * S], [0.026 * S, 0.002 * S],
        [0.016 * S, 0.016 * S], [0, 0.020 * S]
    ], 12));
    for (let i = 0; i < 5; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 5;
        const rTip = L.rOuter - 0.012 * S;
        const cap = makeMesh(`star_tip_cap_${i + 1}`, tipCapGeo, matTrim);
        cap.position.set(Math.cos(ang) * rTip, Math.sin(ang) * rTip, 0);
        cap.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(cap);
    }
    tipCapGeo.dispose();

    const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, 0.032 * S, 0.007 * S, 2, 2.4));
    for (let i = 0; i < 5; i++) {
        const ang = Math.PI * 0.5 + ((i * 2 + 1) * Math.PI) / 5;
        const rVal = L.rInner + 0.002 * S;
        const riv = makeMesh(`star_valley_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * rVal, Math.sin(ang) * rVal, 0);
        riv.rotation.z = ang;
        corePivot.add(riv);
    }
    rivetGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.76, 1.38, 0.58);
    const glintGeo = new THREE.SphereGeometry(L.rEye * 0.34, 8, 6);
    const blushGeo = new THREE.SphereGeometry(L.rBlush, 10, 8);
    blushGeo.scale(1.22, 0.64, 0.42);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eyeX = sgn * 0.036 * S;
        const eyeY = 0.010 * S;
        const eye = makeMesh(`star_eye_${side}`, eyeGeo, matEye);
        eye.position.set(eyeX, eyeY, L.zFrontFace - 0.002 * S);
        corePivot.add(markNamedPart(eye));

        const glint = makeMesh(`star_eye_glint_${side}`, glintGeo, matGlint, false);
        glint.position.set(eyeX - 0.003 * S, eyeY + L.rEye * 0.48, L.zFrontFace + L.rEye * 0.44);
        corePivot.add(glint);

        const blush = makeMesh(`star_blush_${side}`, blushGeo, matBlush, false);
        blush.position.set(sgn * 0.062 * S, -0.022 * S, L.zFrontFace - 0.003 * S);
        corePivot.add(blush);
    }
    eyeGeo.dispose();
    glintGeo.dispose();
    blushGeo.dispose();

    const crownBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCrownGem * 1.24, 0], [L.rCrownGem * 1.18, 0.016 * S],
        [L.rCrownGem * 0.88, 0.018 * S], [0, 0.010 * S]
    ], 12));
    const crownBezel = makeMesh('star_crown_bezel', crownBezelGeo, matTrim);
    crownBezel.position.set(0, L.rOuter * 0.56, L.zDomeOffset + L.domeDepth * 0.5 - 0.002 * S);
    crownBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(markNamedPart(crownBezel));
    crownBezelGeo.dispose();

    const crownGemRaw = new THREE.OctahedronGeometry(L.rCrownGem, 0);
    crownGemRaw.scale(0.88, 1.12, 0.70);
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(crownGemRaw), 0.16);
    const crownGem = makeMesh('star_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, L.rOuter * 0.56, L.zDomeOffset + L.domeDepth * 0.5 + 0.015 * S);
    corePivot.add(markNamedPart(crownGem));
    crownGemGeo.dispose();

    const backBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBackBezel, 0], [L.rBackBezel * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 18));
    const backBezel = makeMesh('star_back_bezel', backBezelGeo, matTrim);
    backBezel.position.set(0, 0, -(L.zFrontFace - 0.004 * S));
    backBezel.rotation.x = -Math.PI * 0.5;
    corePivot.add(markNamedPart(backBezel));
    backBezelGeo.dispose();

    mountSurfaceDecal('star_back_decal', backBezel, matBackDecal, [L.rBackDecal * 2, L.rBackDecal * 2], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    if (L.hasPedestal) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.018 * S],
            [L.rPlinthBot * 0.86, 0.028 * S], [L.rPlinthTop, L.plinthH - 0.012 * S],
            [L.rPlinthTop * 1.06, L.plinthH], [0, L.plinthH]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('star_plinth_base', plinthGeo, matTrim)));
        plinthGeo.dispose();

        const padGeo = makeLatheProfile([
            [0, L.plinthH - 0.004 * S], [L.rPlinthTop * 0.88, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.84, L.plinthH + 0.012 * S], [0, L.plinthH + 0.015 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('star_plinth_velvet', padGeo, matVelvet)));
        padGeo.dispose();

        const notchY = L.starCenterY - L.rInner;
        const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH - 0.006 * S], [0.026 * S, L.plinthH - 0.006 * S],
            [0.016 * S, (L.plinthH + notchY) * 0.5], [0.022 * S, notchY + 0.018 * S],
            [0, notchY + 0.022 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('star_cradle_stem', stemGeo, matTrim)));
        stemGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const prongPts = [
                [sgn * 0.014 * S, L.plinthH + 0.010 * S, 0],
                [sgn * 0.064 * S, notchY - 0.022 * S, 0],
                [sgn * 0.098 * S, notchY - 0.016 * S, 0]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.010 * S, 0.008 * S], 10, 8, { profile: 'round' });
            animGroup.add(makeMesh(`star_cradle_prong_${side}`, prongGeo, matTrim));
            prongGeo.dispose();
        }

        const pRivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const pr = makeMesh(`star_plinth_rivet_${i + 1}`, pRivGeo, matTrim);
            pr.position.set(Math.cos(a) * L.rPlinthBot * 0.94, 0.014 * S, Math.sin(a) * L.rPlinthBot * 0.94);
            animGroup.add(pr);
        }
        pRivGeo.dispose();

        const frontGemRaw = new THREE.OctahedronGeometry(0.016 * S, 0);
        frontGemRaw.scale(0.9, 1.0, 0.6);
        const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(frontGemRaw), 0.14);
        const frontGem = makeMesh('star_plinth_gem', frontGemGeo, matCore, false);
        frontGem.position.set(0, L.plinthH * 0.54, L.rPlinthTop * 0.98);
        animGroup.add(frontGem);
        frontGemGeo.dispose();
    }

    if (L.hasHaloRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.starCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, -0.22] });

        const ringPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.010 * S, 28, 8, { closed: true, profile: 'd_trim' }));
        const haloMesh = makeMesh('star_halo_ring', haloGeo, matTrim);
        haloMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const sparkRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
        sparkRaw.scale(0.85, 1.35, 0.85);
        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(sparkRaw), 0.18);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const spark = makeMesh(`star_halo_spark_${i + 1}`, sparkGeo, matCore, false);
            spark.position.set(Math.cos(a) * L.rHalo, 0.012 * S * (i % 2 === 0 ? 1 : -1), Math.sin(a) * L.rHalo);
            spark.userData.allowFloat = true;
            ringOffset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.starCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_star_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}