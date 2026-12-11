// Asset: invincibility_star_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'invincibility_star_orb',
    name: 'Invincibility Star Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff', 'invincibility_relic'],
    sceneTags: ['powerup', 'invincibility', 'star', 'orb', 'pickup', 'relic', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.125, max: 0.185, step: 0.015 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Invincibility Orb',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.155, hasOrbitRings: true, hasCrownHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Star Capsule',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.125, hasOrbitRings: false, hasCrownHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Celestial Relic',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.185, hasOrbitRings: true, hasCrownHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Supernova Night Pulse',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.170, hasOrbitRings: true, hasCrownHalo: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unchained Astral Core',
            values: { rarity: 'epic', accentColor: '#FF3B6B', orbRadius: 0.155, hasOrbitRings: true, hasCrownHalo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['speed_boost_wings_orb', 'shield_barrier_crystal', 'double_score_crown', 'health_heart_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.125, 0.185, 0.155);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasCrownHalo = options.hasCrownHalo !== undefined ? Boolean(options.hasCrownHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasOrbitRings, hasCrownHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { star: '#00E5FF', trim: '#B8C4D0', trimDark: '#475569', plinth: '#2C3E5E', cushion: '#1E2D47', glass: '#D8F6FF' },
        epic: { star: '#FF5CD6', trim: '#DCA168', trimDark: '#524066', plinth: '#3B2B54', cushion: '#271B3B', glass: '#F2E0FF' },
        legendary: { star: '#FFD447', trim: '#D4A24C', trimDark: '#4B4453', plinth: '#2C354D', cushion: '#7A2334', glass: '#FFF4D6' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const starHex = resolveHex(accentColor, pal.star);

    const rOrb = orbRadius * S;
    const plinthH = 0.095 * S;
    const maxBodyOuterR = rOrb + (hasCrownHalo ? 0.015 * S : 0.008 * S);

    const L = strictLayout({
        S,
        rOrb,
        plinthH,
        rPlinthBot: rOrb * 0.90,
        rPlinthMid: rOrb * 0.80,
        rPlinthTop: rOrb * 0.68,
        orbCenterY: plinthH + rOrb * 0.94,
        rStarOut: rOrb * 0.66,
        rStarIn: rOrb * 0.33,
        starDepth: rOrb * 0.34,
        rRing1: maxBodyOuterR + 0.036 * S,
        rRing2: maxBodyOuterR + 0.056 * S,
        rRingTube: 0.0075 * S,
        hasOrbitRings,
        hasCrownHalo
    });

    const matPlinth = makeMat('mat_orb_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_orb_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_orb_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrimDark = makeMat('mat_orb_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
    });
    const matRing = makeMat('mat_orb_ring', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matStarCore = makeMat('mat_star_core', 'emissive_core', {
        color: starHex, roughness: 0.12, metalness: 0.20,
        emissive: starHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: starHex, dayEmissiveIntensity: 0.42,
        nightEmissive: starHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matStarEye = makeMat('mat_star_eye', 'secondary_trim', {
        color: '#1E2433', roughness: 0.10, metalness: 0.14
    });
    const matGem = makeMat('mat_orb_gem', 'emissive_core', {
        color: starHex, roughness: 0.10, metalness: 0.18,
        emissive: starHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: starHex, dayEmissiveIntensity: 0.24,
        nightEmissive: starHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_orb_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plinth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = starHex;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.62 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const glow = rHex(applied.accentColor, p.star);
        if (matByName.mat_orb_plinth) matByName.mat_orb_plinth.color.set(p.plinth);
        if (matByName.mat_orb_cushion) matByName.mat_orb_cushion.color.set(p.cushion);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_trim_dark) matByName.mat_orb_trim_dark.color.set(p.trimDark);
        if (matByName.mat_orb_ring) matByName.mat_orb_ring.color.set(p.trim);
        if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(glow);
            setDayEmissive(matByName.mat_star_core, glow, 0.42);
            setNightEmissive(matByName.mat_star_core, glow, 1.45);
        }
        if (matByName.mat_orb_gem) {
            matByName.mat_orb_gem.color.set(glow);
            setDayEmissive(matByName.mat_orb_gem, glow, 0.24);
            setNightEmissive(matByName.mat_orb_gem, glow, 1.15);
        }
    });

    // ---- 1. Sculpted Celestial Pedestal Base (Floor-Grounded) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.018 * S],
        [L.rPlinthMid, 0.032 * S],
        [L.rPlinthTop * 0.94, L.plinthH * 0.62],
        [L.rPlinthTop * 1.04, L.plinthH * 0.88],
        [L.rPlinthTop, L.plinthH],
        [L.rPlinthTop * 0.72, L.plinthH - 0.014 * S],
        [0, L.plinthH - 0.018 * S]
    ], lodSeg(20, 12)));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_base', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthBot * 0.96, 0.002 * S],
        [L.rPlinthBot + 0.010 * S, 0.006 * S],
        [L.rPlinthBot + 0.010 * S, 0.022 * S],
        [L.rPlinthMid + 0.006 * S, 0.030 * S],
        [L.rPlinthMid * 0.95, 0.022 * S]
    ], lodSeg(20, 12)));
    animGroup.add(makeMesh('orb_plinth_base_rim', baseRimGeo, matTrim));
    baseRimGeo.dispose();

    const cradleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.92, L.plinthH * 0.78],
        [L.rPlinthTop * 1.10, L.plinthH * 0.84],
        [L.rPlinthTop * 1.12, L.plinthH + 0.006 * S],
        [L.rPlinthTop * 0.94, L.plinthH + 0.014 * S],
        [L.rPlinthTop * 0.84, L.plinthH - 0.004 * S]
    ], lodSeg(20, 12)));
    animGroup.add(markNamedPart(makeMesh('orb_cradle_collar', cradleCollarGeo, matTrim)));
    cradleCollarGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [L.rPlinthTop * 0.56, L.plinthH - 0.014 * S],
        [L.rPlinthTop * 0.88, L.plinthH - 0.006 * S],
        [L.rPlinthTop * 0.90, L.plinthH + 0.012 * S],
        [L.rPlinthTop * 0.62, L.plinthH + 0.004 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('orb_velvet_cushion', cushionGeo, matCushion));
    cushionGeo.dispose();

    // 4 Base Foot Buttresses (Staggered at 45 deg)
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.044 * S, 0.006 * S, 2, 2.35, 0.78));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`orb_plinth_buttress_${i + 1}`, footGeo, matTrimDark);
        const rFoot = L.rPlinthBot * 0.93;
        foot.position.set(Math.sin(ang) * rFoot, 0.024 * S, Math.cos(ang) * rFoot);
        foot.rotation.y = ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 4 Faceted Collar Gems (Cardinal 0, 90, 180, 270 deg)
    const baseGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const gem = makeMesh(`orb_collar_gem_${i + 1}`, baseGemGeo, matGem);
        const rGem = L.rPlinthTop * 1.11;
        gem.position.set(Math.sin(ang) * rGem, L.plinthH * 0.94, Math.cos(ang) * rGem);
        gem.rotation.y = ang;
        animGroup.add(gem);
    }
    baseGemGeo.dispose();

    // Front Medallion Boss + Crest Decal & Rear Architectural Clasp
    const rMedallion = 0.026 * S;
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rMedallion * 1.14, 0],
        [rMedallion * 1.14, 0.010 * S],
        [rMedallion, 0.016 * S],
        [0, 0.016 * S]
    ], 16));
    medallionGeo.rotateX(Math.PI * 0.5);
    const frontBoss = makeMesh('orb_front_medallion', medallionGeo, matTrim);
    frontBoss.position.set(0, L.plinthH * 0.48, L.rPlinthMid * 0.92);
    animGroup.add(frontBoss);
    mountSurfaceDecal('orb_crest_decal', frontBoss, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rearClasp = makeMesh('orb_rear_clasp', medallionGeo, matTrimDark);
    rearClasp.position.set(0, L.plinthH * 0.48, -L.rPlinthMid * 0.92);
    rearClasp.rotation.y = Math.PI;
    animGroup.add(rearClasp);
    medallionGeo.dispose();

    // ---- 2. Outer Crystal Orb Shell ----
    const orbGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(24, 14), lodSeg(18, 10));
    const orbMesh = makeMesh('orb_crystal_shell', orbGeo, matGlass, false);
    orbMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(markNamedPart(orbMesh));
    orbGeo.dispose();

    // Lower Cradle Support Ring hugging orb bottom hemisphere
    const yBand = L.orbCenterY - L.rOrb * 0.58;
    const rBand = Math.sqrt(Math.max(0.0001, L.rOrb * L.rOrb - (L.orbCenterY - yBand) * (L.orbCenterY - yBand))) + 0.006 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBand - 0.005 * S, yBand - 0.008 * S],
        [rBand + 0.007 * S, yBand - 0.004 * S],
        [rBand + 0.007 * S, yBand + 0.005 * S],
        [rBand - 0.004 * S, yBand + 0.009 * S]
    ], lodSeg(20, 12)));
    animGroup.add(makeMesh('orb_lower_girdle', bandGeo, matTrimDark));
    bandGeo.dispose();

    // ---- 3. Hero Inner 3D 5-Pointed Invincibility Star (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-360, 360], z: [-25, 25] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 16,
            spinAxis: 'y',
            bobAmpMeters: 0.008 * S,
            bobHz: 1.2
        }
    });

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? L.rStarOut : L.rStarIn;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, L.starDepth, 0.014 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.16
    });
    const starMain = makeMesh('star_core_main', starGeo, matStarCore, false);
    starMain.userData.allowFloat = true;
    corePivot.add(markNamedPart(starMain));
    starGeo.dispose();

    // Faceted Front & Back Star Core Crests (4-view depth)
    const crestGeo = makeFaceted(new THREE.OctahedronGeometry(L.rStarIn * 0.42, 0));
    crestGeo.scale(0.85, 1.10, 0.42);
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const crest = makeMesh(`star_core_crest_${tag}`, crestGeo, matTrim, false);
        crest.position.set(0, -L.rStarIn * 0.08, zSign * (L.starDepth * 0.5 + 0.008 * S));
        crest.userData.allowFloat = true;
        corePivot.add(crest);
    }
    crestGeo.dispose();

    // Stylized Chibi Vertical Glossy Eyes on Front Face of Star
    const eyeGeo = new THREE.SphereGeometry(L.rStarIn * 0.17, 10, 8);
    eyeGeo.scale(0.58, 1.42, 0.46);
    for (const [side, xSign] of [['l', 1], ['r', -1]]) {
        const eye = makeMesh(`star_core_eye_${side}`, eyeGeo, matStarEye, false);
        eye.position.set(xSign * L.rStarIn * 0.34, L.rStarIn * 0.24, L.starDepth * 0.5 + 0.011 * S);
        eye.userData.allowFloat = true;
        corePivot.add(eye);
    }
    eyeGeo.dispose();

    // ---- 4. Optional Celestial Crown Halo & 4 Clasping Prongs (Structure Knob 1) ----
    if (L.hasCrownHalo) {
        const evalOrbRAtY = (y) => {
            const dy = y - L.orbCenterY;
            if (Math.abs(dy) >= L.rOrb) return 0;
            return Math.sqrt(Math.max(0, L.rOrb * L.rOrb - dy * dy));
        };

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sx = Math.sin(ang), cz = Math.cos(ang);
            const ribPts = [];
            const yStart = L.plinthH * 0.86;
            const yEnd = L.orbCenterY + L.rOrb * 0.46;
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = yStart + t * (yEnd - yStart);
                const rSurf = Math.max(L.rPlinthTop * 0.96, evalOrbRAtY(y));
                const rClear = rSurf + 0.008 * S + Math.sin(t * Math.PI) * 0.004 * S;
                ribPts.push([sx * rClear, y, cz * rClear]);
            }
            const prongGeo = makeTaperedTube(ribPts, [0.009 * S, 0.0075 * S, 0.0045 * S], 10, 6, { profile: 'strap', aspect: 0.55 });
            animGroup.add(makeMesh(`orb_clasping_prong_${i + 1}`, prongGeo, matTrim));
            prongGeo.dispose();
        }

        const apexY = L.orbCenterY + L.rOrb;
        const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.014 * S, apexY - 0.010 * S],
            [0.044 * S, apexY - 0.004 * S],
            [0.050 * S, apexY + 0.014 * S],
            [0.036 * S, apexY + 0.022 * S],
            [0.020 * S, apexY + 0.010 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('orb_crown_collar', crownRingGeo, matTrim)));
        crownRingGeo.dispose();

        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        crownGemGeo.scale(0.82, 1.35, 0.82);
        const crownGem = makeMesh('orb_crown_finial_gem', crownGemGeo, matGem);
        crownGem.position.set(0, apexY + 0.034 * S, 0);
        animGroup.add(crownGem);
        crownGemGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.005 * S, 0.018 * S], [0, 0.032 * S]
        ], 6));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const spike = makeMesh(`orb_crown_spike_${i + 1}`, spikeGeo, matTrim);
            spike.position.set(Math.sin(ang) * 0.040 * S, apexY + 0.014 * S, Math.cos(ang) * 0.040 * S);
            spike.rotation.y = ang;
            spike.rotation.x = 0.42;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    // ---- 5. Optional Dual Orbiting Starlight Rings (Structure Knob 2) ----
    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });

        const r1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1 - L.rRingTube, 0],
            [L.rRing1, -L.rRingTube * 0.72],
            [L.rRing1 + L.rRingTube, 0],
            [L.rRing1, L.rRingTube * 0.72],
            [L.rRing1 - L.rRingTube, 0]
        ], lodSeg(28, 16)));
        const ring1Mesh = makeMesh('orb_inner_gyro_ring', r1Geo, matRing);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ring1Mesh));
        r1Geo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const spark = makeMesh(`orb_ring1_spark_${i + 1}`, sparkGeo, matGem, false);
            spark.position.set(Math.cos(ang) * L.rRing1, 0, Math.sin(ang) * L.rRing1);
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.52, -0.30] });

        const r2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2 - L.rRingTube * 0.85, 0],
            [L.rRing2, -L.rRingTube * 0.65],
            [L.rRing2 + L.rRingTube * 0.85, 0],
            [L.rRing2, L.rRingTube * 0.65],
            [L.rRing2 - L.rRingTube * 0.85, 0]
        ], lodSeg(30, 16)));
        const ring2Mesh = makeMesh('orb_outer_gyro_ring', r2Geo, matRing);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(markNamedPart(ring2Mesh));
        r2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI;
            const node = makeMesh(`orb_ring2_node_${i + 1}`, sparkGeo, matTrim);
            node.position.set(Math.cos(ang) * L.rRing2, 0, Math.sin(ang) * L.rRing2);
            node.scale.set(1.25, 0.75, 1.25);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        sparkGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_invincibility_star_orb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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