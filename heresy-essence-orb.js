// Asset: heresy_essence_orb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'heresy_essence_orb',
    name: 'Heresy Essence Orb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'crafting_essence'],
    sceneTags: ['orb', 'essence', 'heresy', 'relic', 'loot', 'pickup', 'dark_fantasy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreRatio: { type: 'number', group: 'proportion', default: 0.50, min: 0.34, max: 0.62, step: 0.04 },
        hasRunicRings: { type: 'boolean', group: 'structure', default: true },
        hasCageSeals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Heresy Orb',
            values: { rarity: 'epic', accentColor: '', coreRatio: 0.50, hasRunicRings: true, hasCageSeals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unbound Void Core',
            values: { rarity: 'rare', accentColor: '', coreRatio: 0.36, hasRunicRings: false, hasCageSeals: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Heresy',
            values: { rarity: 'legendary', accentColor: '', coreRatio: 0.62, hasRunicRings: true, hasCageSeals: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Awakened Night Essence',
            values: { rarity: 'epic', accentColor: '#FF2A6D', coreRatio: 0.54, hasRunicRings: true, hasCageSeals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Relic Sphere',
            values: { rarity: 'legendary', accentColor: '#9D4EDD', coreRatio: 0.46, hasRunicRings: false, hasCageSeals: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cursed_obsidian_altar', 'heretic_censer_flail', 'abyssal_soul_phylactery', 'forbidden_grimoire_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        mountPivotAtLocal, makeOffsetGroup, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreRatio = clamp(options.coreRatio, 0.34, 0.62, 0.50);
    const hasRunicRings = options.hasRunicRings !== undefined ? Boolean(options.hasRunicRings) : true;
    const hasCageSeals = options.hasCageSeals !== undefined ? Boolean(options.hasCageSeals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coreRatio, hasRunicRings, hasCageSeals, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#6C5CE7', metal: '#5C6675', ring: '#8C9AB0', stone: '#363B45', wax: '#8E24AA', glass: '#C7D8FF' },
        epic: { core: '#E62E6B', metal: '#6E5544', ring: '#C4914A', stone: '#32353E', wax: '#A81C3A', glass: '#F2C6DC' },
        legendary: { core: '#FF6A1A', metal: '#4B4450', ring: '#E0AE4C', stone: '#2B2933', wax: '#C62828', glass: '#FFE0B8' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBase: 0.132 * S,
        baseH: 0.032 * S,
        rPlinth: 0.098 * S,
        plinthTopY: 0.094 * S,
        rCup: 0.072 * S,
        orbCenterY: 0.242 * S,
        rOrb: 0.116 * S,
        rCore: 0.116 * S * coreRatio,
        rShard: 0.022 * S * (0.75 + coreRatio * 0.5),
        rMedallion: 0.034 * S,
        rCrown: 0.052 * S,
        crownCollarY: 0.348 * S,
        finialTopY: 0.446 * S,
        rRing1: 0.168 * S,
        rRing2: 0.188 * S,
        hasRunicRings: hasRunicRings ? 1 : 0,
        hasCageSeals: hasCageSeals ? 1 : 0
    });

    const matStone = makeMat('mat_heresy_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_heresy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matRing = makeMat('mat_heresy_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matParchment = makeMat('mat_heresy_parchment', 'cloth_accent', {
        color: '#D8C7A6', roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_heresy_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.46, metalness: 0.04
    });
    const matCore = makeMat('mat_heresy_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_heresy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matSigilDecal = makeCanvasDecal('mat_heresy_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E1A24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rr = i % 2 === 0 ? r * 0.72 : r * 0.34;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.24, r * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#16111B';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.06, r * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.16,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_heresy_stone) matByName.mat_heresy_stone.color.set(p.stone);
        if (matByName.mat_heresy_metal) matByName.mat_heresy_metal.color.set(p.metal);
        if (matByName.mat_heresy_ring) matByName.mat_heresy_ring.color.set(p.ring);
        if (matByName.mat_heresy_wax) matByName.mat_heresy_wax.color.set(p.wax);
        if (matByName.mat_heresy_glass) matByName.mat_heresy_glass.color.set(p.glass);
        if (matByName.mat_heresy_core) {
            matByName.mat_heresy_core.color.set(cHex);
            setDayEmissive(matByName.mat_heresy_core, cHex, 0.42);
            setNightEmissive(matByName.mat_heresy_core, cHex, 1.45);
        }
        if (matByName.mat_heresy_sigil) {
            setDayEmissive(matByName.mat_heresy_sigil, cHex, 0.18);
            setNightEmissive(matByName.mat_heresy_sigil, cHex, 0.95);
        }
    });

    const evalOrbR = (y) => {
        const dy = y - L.orbCenterY;
        const sq = L.rOrb * L.rOrb - dy * dy;
        return sq > 0 ? Math.sqrt(sq) : 0;
    };

    // 1. Stepped Obsidian Pedestal & Chalice Cradle
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.55],
        [L.rBase * 0.88, L.baseH], [0, L.baseH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_base', baseGeo, matStone)));
    baseGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S], [L.rPlinth * 1.06, L.baseH - 0.008 * S],
        [L.rPlinth, L.baseH + 0.018 * S], [L.rPlinth * 0.86, L.plinthTopY - 0.012 * S],
        [L.rPlinth * 0.94, L.plinthTopY], [0, L.plinthTopY]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.008 * S], [L.rPlinth * 0.98, L.plinthTopY - 0.008 * S],
        [L.rPlinth * 1.04, L.plinthTopY + 0.010 * S], [L.rCup * 0.84, L.plinthTopY + 0.024 * S],
        [L.rCup, L.orbCenterY - L.rOrb + 0.018 * S], [0, L.orbCenterY - L.rOrb + 0.006 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_base_collar', baseCollarGeo, matMetal)));
    baseCollarGeo.dispose();

    // 2. Four Sculpted Containment Claws + Rivets (strictly outside evalOrbR)
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const clawPts = [
            [c * (L.rPlinth * 0.84), L.plinthTopY - 0.004 * S, s * (L.rPlinth * 0.84)],
            [c * (L.rCup * 1.18), L.plinthTopY + 0.028 * S, s * (L.rCup * 1.18)]
        ];
        for (let k = 1; k <= 5; k++) {
            const t = k / 5;
            const y = (L.orbCenterY - L.rOrb * 0.86) + t * (L.rOrb * 1.08);
            const r = evalOrbR(y) + 0.011 * S + (k === 5 ? 0.004 * S : 0);
            clawPts.push([c * r, y, s * r]);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.0045 * S], 12, 6, { profile: 'd_trim' }));
        animGroup.add(markNamedPart(makeMesh(`orb_claw_${i + 1}`, clawGeo, matMetal)));
        clawGeo.dispose();

        const rivet = makeMesh(`orb_claw_rivet_${i + 1}`, rivetGeo, matRing);
        rivet.position.set(c * (L.rPlinth * 0.99), L.plinthTopY + 0.006 * S, s * (L.rPlinth * 0.99));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 3. Outer Containment Glass Sphere (closed watertight lathe)
    const glassPts = [];
    const glassSteps = 14;
    for (let i = 0; i <= glassSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / glassSteps) * Math.PI;
        const r = i === 0 || i === glassSteps ? 0 : Math.cos(phi) * L.rOrb;
        const y = L.orbCenterY + Math.sin(phi) * L.rOrb;
        glassPts.push([r, y]);
    }
    const glassGeo = makeLatheProfile(glassPts, 24);
    animGroup.add(markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 4. Equatorial Band + Front & Back Sigil Medallions (4-view polish)
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOrb + 0.004 * S, L.orbCenterY - 0.013 * S],
        [L.rOrb + 0.015 * S, L.orbCenterY - 0.009 * S],
        [L.rOrb + 0.015 * S, L.orbCenterY + 0.009 * S],
        [L.rOrb + 0.004 * S, L.orbCenterY + 0.013 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('orb_equator_band', eqBandGeo, matMetal)));
    eqBandGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.88, 0.015 * S], [0, 0.015 * S]
    ], 16));
    const frontMed = makeMesh('orb_front_medallion', medGeo, matRing);
    frontMed.rotation.x = Math.PI * 0.5;
    frontMed.position.set(0, L.orbCenterY, L.rOrb + 0.008 * S);
    animGroup.add(markNamedPart(frontMed));

    const backMed = makeMesh('orb_back_medallion', medGeo, matRing);
    backMed.rotation.x = -Math.PI * 0.5;
    backMed.position.set(0, L.orbCenterY, -(L.rOrb + 0.008 * S));
    animGroup.add(markNamedPart(backMed));
    medGeo.dispose();

    mountSurfaceDecal('orb_front_sigil_decal', frontMed, matSigilDecal, [L.rMedallion * 1.60, L.rMedallion * 1.60], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('orb_back_sigil_decal', backMed, matSigilDecal, [L.rMedallion * 1.60, L.rMedallion * 1.60], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Crown Polar Collar, Studs & Heresy Spire Finial
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownCollarY - 0.006 * S], [L.rCrown * 1.06, L.crownCollarY - 0.006 * S],
        [L.rCrown * 1.12, L.crownCollarY + 0.012 * S], [L.rCrown * 0.86, L.crownCollarY + 0.024 * S],
        [0, L.crownCollarY + 0.024 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_crown_collar', crownCollarGeo, matMetal)));
    crownCollarGeo.dispose();

    const crownStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`orb_crown_stud_${i + 1}`, crownStudGeo, matRing);
        stud.position.set(Math.cos(a) * L.rCrown * 1.04, L.crownCollarY + 0.008 * S, Math.sin(a) * L.rCrown * 1.04);
        animGroup.add(stud);
    }
    crownStudGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownCollarY + 0.018 * S], [L.rCrown * 0.62, L.crownCollarY + 0.018 * S],
        [L.rCrown * 0.46, L.crownCollarY + 0.036 * S], [L.rCrown * 0.66, L.crownCollarY + 0.046 * S],
        [L.rCrown * 0.28, L.crownCollarY + 0.068 * S], [L.rCrown * 0.14, L.finialTopY - 0.014 * S],
        [0, L.finialTopY]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('orb_crown_finial', finialGeo, matRing)));
    finialGeo.dispose();

    // 6. Core Pivot: Opaque Faceted Heresy Crystal Heart + 4 Inner Orbiting Shards
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.9 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const coreMesh = makeMesh('orb_heresy_core', coreGeo, matCore, false);
    coreMesh.scale.set(0.92, 1.18, 0.92);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
    const shardOrbitR = Math.min(L.rOrb * 0.72, L.rCore + 0.024 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const sh = makeMesh(`orb_inner_shard_${i + 1}`, shardGeo, matCore, false);
        const yOff = (i % 2 === 0 ? 0.022 : -0.022) * S;
        sh.position.set(Math.cos(a) * shardOrbitR, yOff, Math.sin(a) * shardOrbitR);
        sh.rotation.set((rand() - 0.5) * 0.4, a, (rand() - 0.5) * 0.4);
        sh.scale.set(0.68, 1.35, 0.68);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    }
    shardGeo.dispose();

    // 7. Structure Toggle A: Gothic Meridian Cage Ribs + Pedestal Wax-Sealed Parchments
    if (hasCageSeals) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const y = (L.plinthTopY + 0.008 * S) + t * (L.crownCollarY - L.plinthTopY - 0.006 * S);
                const r = Math.max(L.rCrown * 0.92, evalOrbR(y) + 0.011 * S);
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, 0.0055 * S, 12, 6, { profile: 'strap' }));
            animGroup.add(markNamedPart(makeMesh(`orb_cage_rib_${i + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }

        const sealSheetGeo = makeSubdividedSheet(0.036 * S, 0.068 * S, 0.005 * S, {
            segX: 4, segY: 6, topWidthRatio: 0.85, bottomWidthRatio: 1.06,
            curveZ: 0.012 * S, pleatAmp: 0.0025 * S, pleatCount: 2, centered: false
        });
        const waxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.019 * S, 0.006 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
        ], 12));

        for (const [idx, sgn] of [[-1], [1]].entries()) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const strip = makeMesh(`orb_seal_parchment_${sideTag}`, sealSheetGeo, matParchment);
            strip.position.set(sgn * (L.rPlinth * 0.92), L.plinthTopY - 0.004 * S, 0);
            strip.rotation.set(0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, (idx === 0 ? 0.04 : -0.04));
            animGroup.add(markNamedPart(strip));

            const wax = makeMesh(`orb_wax_seal_${sideTag}`, waxGeo, matWax);
            wax.position.set(sgn * (L.rPlinth * 0.96), L.plinthTopY - 0.008 * S, 0);
            wax.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(markNamedPart(wax));
        }
        sealSheetGeo.dispose();
        waxGeo.dispose();
    }

    // 8. Structure Toggle B: Twin Orbiting Runic Gimbal Rings (Zeroed Pivots + Strict Clearance)
    if (hasRunicRings) {
        const buildRunicRing = (pivotName, offsetName, ringName, rRing, tubeR, tiltRot, spinRpm) => {
            const rPivot = mountPivotAtLocal(pivotName, animGroup, [0, L.orbCenterY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm, spinAxis: 'y' }
            });
            const rOffset = makeOffsetGroup(rPivot, offsetName, { rot: tiltRot });
            const ringPts = [];
            const segs = 24;
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
            }
            const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, tubeR, 28, 6, {
                profile: 'strap', closed: true, normalHint: [0, 1, 0], aspect: 1.4
            }));
            const ringMesh = makeMesh(ringName, ringGeo, matRing);
            ringMesh.userData.allowFloat = true;
            rOffset.add(markNamedPart(ringMesh));
            ringGeo.dispose();

            const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(tubeR * 1.45, 0)));
            for (let j = 0; j < 4; j++) {
                const a = (j * 0.5) * Math.PI;
                const node = makeMesh(`${ringName}_node_${j + 1}`, nodeGeo, matCore, false);
                node.position.set(Math.cos(a) * rRing, 0, Math.sin(a) * rRing);
                node.userData.allowFloat = true;
                rOffset.add(node);
            }
            nodeGeo.dispose();
        };

        buildRunicRing('ring_1_pivot', 'ring_1_offset', 'orb_runic_ring_inner', L.rRing1, 0.0072 * S, [0.34, 0, 0.18], 22);
        buildRunicRing('ring_2_pivot', 'ring_2_offset', 'orb_runic_ring_outer', L.rRing2, 0.0064 * S, [-0.40, 0.50, -0.22], -16);
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_heresy_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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