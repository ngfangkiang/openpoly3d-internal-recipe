// Asset: refresher_energy_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Grounded arcane-tech relic plinth cradling a faceted crystalline energy core and dual orbiting chrono-refresh gyro rings.

export const meta = {
    id: 'refresher_energy_orb',
    name: 'Refresher Energy Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'cooldown_reset', 'energy_refill'],
    sceneTags: ['orb', 'energy', 'refresher', 'powerup', 'pickup', 'relic', 'cooldown', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasCradleClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chrono Refresher Orb',
            values: { rarity: 'epic', accentColor: '', orbRadius: 1.0, hasGyroRings: true, hasCradleClaws: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Charge Cell',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.85, hasGyroRings: false, hasCradleClaws: true, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Refresher',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 1.15, hasGyroRings: true, hasCradleClaws: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overcharged Night Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 1.05, hasGyroRings: true, hasCradleClaws: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Solar Gyro Orb',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', orbRadius: 1.10, hasGyroRings: true, hasCradleClaws: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mana_surge_crystal', 'haste_chrono_boots', 'aegis_shield_pickup', 'arcane_cooldown_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.85, 1.18, 1.0);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasCradleClaws = options.hasCradleClaws !== undefined ? Boolean(options.hasCradleClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasGyroRings, hasCradleClaws, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#00E5FF', metal: '#B8C4D0', ring: '#8EA2B8', plinth: '#444C58', velvet: '#27466E' },
        epic: { core: '#38F2C6', metal: '#D4A24C', ring: '#C4923E', plinth: '#3E434E', velvet: '#264E54' },
        legendary: { core: '#FF9E2C', metal: '#E6B84C', ring: '#D99B38', plinth: '#3A3842', velvet: '#6B2A3A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrbVal = 0.122 * S * orbRadius;
    const plinthHVal = 0.086 * S;
    const stemHVal = 0.072 * S;
    const orbCenterYVal = plinthHVal + stemHVal + rOrbVal;

    const L = strictLayout({
        S,
        rPlinth: 0.146 * S,
        plinthH: plinthHVal,
        rStem: 0.036 * S,
        stemH: stemHVal,
        rOrb: rOrbVal,
        rCore: rOrbVal * 0.54,
        rCap: rOrbVal * 0.44,
        orbCenterY: orbCenterYVal,
        finialH: 0.056 * S,
        rRing1Inner: rOrbVal + 0.036 * S,
        rRing1Outer: rOrbVal + 0.052 * S,
        rRing2Inner: rOrbVal + 0.058 * S,
        rRing2Outer: rOrbVal + 0.074 * S,
        medallionSize: 0.064 * S,
        hasGyroRings,
        hasCradleClaws
    });

    const matPlinth = makeMat('mat_orb_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_orb_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orb_ring', 'secondary_trim', {
        color: pal.ring, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matEmblem = makeCanvasDecal('mat_orb_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#252B36';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8FFF9';
        ctx.fillStyle = '#E8FFF9';
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        for (const startAng of [-Math.PI * 0.82, Math.PI * 0.18]) {
            const endAng = startAng + Math.PI * 0.68;
            const arcR = r * 0.54;
            ctx.beginPath();
            ctx.arc(cx, cy, arcR, startAng, endAng);
            ctx.stroke();
            const ax = cx + Math.cos(endAng) * arcR;
            const ay = cy + Math.sin(endAng) * arcR;
            const tx = -Math.sin(endAng), ty = Math.cos(endAng);
            const nx = Math.cos(endAng), ny = Math.sin(endAng);
            const tip = w * 0.095, wing = w * 0.068;
            ctx.beginPath();
            ctx.moveTo(ax + tx * tip, ay + ty * tip);
            ctx.lineTo(ax - tx * wing + nx * wing, ay - ty * wing + ny * wing);
            ctx.lineTo(ax - tx * wing - nx * wing, ay - ty * wing - ny * wing);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.10 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_plinth) matByName.mat_orb_plinth.color.set(p.plinth);
        if (matByName.mat_orb_velvet) matByName.mat_orb_velvet.color.set(p.velvet);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_ring) matByName.mat_orb_ring.color.set(p.ring);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(g);
            setDayEmissive(matByName.mat_orb_core, g, 0.45);
            setNightEmissive(matByName.mat_orb_core, g, 1.55);
        }
        if (matByName.mat_orb_emblem) {
            setDayEmissive(matByName.mat_orb_emblem, g, 0.25);
            setNightEmissive(matByName.mat_orb_emblem, g, 1.10);
        }
    });

    // 1. Grounded Plinth Base & Central Pedestal Stem
    const segLathe = lodSeg(18, 12);
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.88, L.plinthH * 0.56], [L.rPlinth * 0.80, L.plinthH], [0, L.plinthH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_base', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.78, L.plinthH * 0.48], [L.rPlinth * 0.94, L.plinthH * 0.48],
        [L.rPlinth * 0.96, L.plinthH * 0.64], [L.rPlinth * 0.84, L.plinthH * 0.74], [L.rPlinth * 0.76, L.plinthH * 0.74]
    ], 12));
    animGroup.add(makeMesh('orb_plinth_trim', plinthTrimGeo, matMetal));
    plinthTrimGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinth * 0.66, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.62, L.plinthH + 0.012 * S], [0, L.plinthH + 0.016 * S]
    ], 16);
    animGroup.add(makeMesh('orb_plinth_velvet', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const stud = makeMesh(`orb_plinth_rivet_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rPlinth * 0.92, L.plinthH * 0.56, Math.sin(a) * L.rPlinth * 0.92);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const stemBotY = L.plinthH - 0.010 * S;
    const stemTopY = L.orbCenterY - L.rOrb + 0.016 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, stemBotY], [L.rStem * 1.48, stemBotY], [L.rStem * 1.25, stemBotY + L.stemH * 0.25],
        [L.rStem * 0.82, stemBotY + L.stemH * 0.58], [L.rStem * 1.18, stemTopY], [0, stemTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_stem', stemGeo, matMetal)));
    stemGeo.dispose();

    // 2. Outer Crystal Shell, Polar Caps, Equatorial Band & Medallions
    const spherePairs = [];
    const latSteps = 14;
    for (let i = 0; i <= latSteps; i++) {
        const th = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        const r = (i === 0 || i === latSteps) ? 0 : Math.cos(th) * L.rOrb;
        const y = L.orbCenterY + Math.sin(th) * L.rOrb;
        spherePairs.push([r, y]);
    }
    const glassGeo = makeLatheProfile(spherePairs, segLathe);
    animGroup.add(markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const southCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.orbCenterY - L.rOrb - 0.012 * S],
        [L.rCap * 0.82, L.orbCenterY - L.rOrb - 0.010 * S],
        [L.rCap * 1.12, L.orbCenterY - L.rOrb * 0.86],
        [L.rCap * 0.96, L.orbCenterY - L.rOrb * 0.78],
        [0, L.orbCenterY - L.rOrb * 0.82]
    ], 14));
    animGroup.add(makeMesh('orb_south_cap', southCapGeo, matMetal));
    southCapGeo.dispose();

    const northCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.orbCenterY + L.rOrb * 0.82],
        [L.rCap * 0.98, L.orbCenterY + L.rOrb * 0.78],
        [L.rCap * 1.12, L.orbCenterY + L.rOrb * 0.88],
        [L.rCap * 0.72, L.orbCenterY + L.rOrb + 0.014 * S],
        [0, L.orbCenterY + L.rOrb + 0.018 * S]
    ], 14));
    animGroup.add(makeMesh('orb_north_cap', northCapGeo, matMetal));
    northCapGeo.dispose();

    const finialRaw = makeLatheProfile([
        [0, L.orbCenterY + L.rOrb + 0.008 * S],
        [0.022 * S, L.orbCenterY + L.rOrb + L.finialH * 0.42],
        [0, L.orbCenterY + L.rOrb + L.finialH]
    ], 6);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(finialRaw));
    animGroup.add(markNamedPart(makeMesh('orb_north_finial', finialGeo, matCore, false)));
    finialGeo.dispose();

    const bandHalfH = 0.015 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOrb * 0.97, L.orbCenterY - bandHalfH],
        [L.rOrb + 0.011 * S, L.orbCenterY - bandHalfH * 0.72],
        [L.rOrb + 0.013 * S, L.orbCenterY + bandHalfH * 0.72],
        [L.rOrb * 0.97, L.orbCenterY + bandHalfH],
        [L.rOrb * 0.97, L.orbCenterY - bandHalfH]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('orb_equator_band', bandGeo, matMetal)));
    bandGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.medallionSize, L.medallionSize, 0.018 * S, 0.006 * S, 2, 2.3));
    const medFront = makeMesh('orb_medallion_plate_f', medGeo, matMetal);
    medFront.position.set(0, L.orbCenterY, L.rOrb + 0.007 * S);
    animGroup.add(medFront);
    const medBack = makeMesh('orb_medallion_plate_b', medGeo, matMetal);
    medBack.position.set(0, L.orbCenterY, -(L.rOrb + 0.007 * S));
    animGroup.add(medBack);
    medGeo.dispose();

    const decalD = L.medallionSize * 0.82;
    mountSurfaceDecal('orb_emblem_front', medFront, matEmblem, [decalD, decalD], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
    mountSurfaceDecal('orb_emblem_back', medBack, matEmblem, [decalD, decalD], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    // 3. Energy Core Pivot (Spinning Faceted Crystal + Suspended Inner Charge Shards)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });

    const coreRaw = new THREE.OctahedronGeometry(L.rCore, 1);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    const coreMesh = markNamedPart(makeMesh('orb_inner_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const shardRaw = new THREE.OctahedronGeometry(L.rCore * 0.24, 0);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw));
    const rShardOrbit = L.rOrb * 0.72;
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const yOff = (i % 2 === 0 ? 1 : -1) * L.rCore * 0.36;
        const shard = makeMesh(`orb_charge_shard_${i + 1}`, shardGeo, matCore, false);
        shard.position.set(Math.cos(a) * rShardOrbit, yOff, Math.sin(a) * rShardOrbit);
        shard.rotation.set(0.45, a, 0.32);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 4. Optional Sculpted Cradle Claws (Strictly Outside evalOuterR Across Full Vertical Span)
    const evalOrbOuterR = (y) => {
        const dy = y - L.orbCenterY;
        if (Math.abs(dy) >= L.rOrb) return L.rCap * 0.95;
        return Math.sqrt(Math.max(0, L.rOrb * L.rOrb - dy * dy));
    };

    if (L.hasCradleClaws) {
        const tipRaw = new THREE.OctahedronGeometry(0.015 * S, 0);
        const tipGeo = bakeConvexEdgeHighlight(makeFaceted(tipRaw));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const yBot = L.plinthH * 0.46;
            const yTop = L.orbCenterY + L.rOrb * 0.44;
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const y = yBot + u * (yTop - yBot);
                const rBase = L.rPlinth * 0.84;
                const rHug = evalOrbOuterR(y) + 0.016 * S;
                const r = u < 0.25
                    ? rBase + (rHug - rBase) * (u / 0.25)
                    : rHug + Math.sin(u * Math.PI) * 0.008 * S;
                pts.push([c * r, y, s * r]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.014 * S, 0.011 * S, 0.007 * S], 12, 6, { profile: 'strap' }));
            animGroup.add(markNamedPart(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matMetal)));
            clawGeo.dispose();

            const lastPt = pts[pts.length - 1];
            const tipMesh = makeMesh(`orb_claw_tip_${i + 1}`, tipGeo, matMetal);
            tipMesh.position.set(lastPt[0], lastPt[1] + 0.006 * S, lastPt[2]);
            animGroup.add(tipMesh);
        }
        tipGeo.dispose();
    }

    // 5. Optional Dual Orbiting Chrono-Refresh Gyro Rings (Zero-Clip Clearance)
    if (L.hasGyroRings) {
        const makeGyroRing = (pivotName, offsetName, rIn, rOut, halfH, tiltRot, rpm, nodePrefix) => {
            const ringPivot = mountPivotAtLocal(pivotName, animGroup, [0, L.orbCenterY, 0], {
                role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: rpm, spinAxis: 'y' }
            });
            const ringOffset = makeOffsetGroup(ringPivot, offsetName, { rot: tiltRot });
            const rMid = (rIn + rOut) * 0.5;
            const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rIn, -halfH * 0.72], [rMid, -halfH], [rOut, -halfH * 0.58],
                [rOut, halfH * 0.58], [rMid, halfH], [rIn, halfH * 0.72], [rIn, -halfH * 0.72]
            ], lodSeg(24, 16)));
            const ringMesh = markNamedPart(makeMesh(`${nodePrefix}_band`, rGeo, matRing));
            ringMesh.userData.allowFloat = true;
            ringOffset.add(ringMesh);
            rGeo.dispose();

            const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.3));
            const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.014 * S], [0.018 * S, 0], [0, -0.014 * S], [0.006 * S, 0]
            ], 0.010 * S, 0.002 * S, { axis: 'y' }));

            for (let i = 0; i < 4; i++) {
                const a = i * Math.PI * 0.5;
                const isChevron = (i % 2 === 0);
                const m = makeMesh(`${nodePrefix}_${isChevron ? 'arrow' : 'node'}_${i + 1}`, isChevron ? chevGeo : nodeGeo, isChevron ? matMetal : matCore, !isChevron);
                m.position.set(Math.cos(a) * (rOut + 0.003 * S), 0, Math.sin(a) * (rOut + 0.003 * S));
                m.rotation.y = -a + (isChevron ? Math.PI * 0.5 : 0);
                m.userData.allowFloat = true;
                ringOffset.add(m);
            }
            nodeGeo.dispose();
            chevGeo.dispose();
        };

        makeGyroRing('ring_1_pivot', 'ring_1_offset', L.rRing1Inner, L.rRing1Outer, 0.008 * S, [0.40, 0.0, 0.22], 22, 'gyro_ring_1');
        makeGyroRing('ring_2_pivot', 'ring_2_offset', L.rRing2Inner, L.rRing2Outer, 0.007 * S, [-0.44, 0.35, -0.26], -15, 'gyro_ring_2');
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_refresher_orb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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