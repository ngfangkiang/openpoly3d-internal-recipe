// Asset: soul_gem_phylactery | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
// Massing: Octagonal plinth + faceted soul core & glass jacket + gothic cage + counter-tilted rune rings

export const meta = {
    id: 'soul_gem_phylactery',
    name: 'Soul Gem Phylactery',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['soul_gem', 'phylactery', 'relic', 'gem', 'arcane', 'necromancy', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.03 },
        hasRuneCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Void Amethyst Phylactery',
            values: { rarity: 'epic', accentColor: '', crystalHeight: 0.30, hasRuneCage: true, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Spectral Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.22, hasRuneCage: true, hasOrbitRings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Lich Reliquary',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.40, hasRuneCage: true, hasOrbitRings: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Awakened Soulfire Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.33, hasRuneCage: true, hasOrbitRings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unbound Orbital Gem',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', crystalHeight: 0.28, hasRuneCage: false, hasOrbitRings: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_spellbook_tome', 'obsidian_ritual_chalice', 'spectral_lantern_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.22, 0.40, 0.30);
    const hasRuneCage = options.hasRuneCage !== undefined ? Boolean(options.hasRuneCage) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasRuneCage, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            core: '#00E5FF', glass: '#AEEBFF', metal: '#9AA7B8', ring: '#B8C4D0',
            stone: '#48515E', seal: '#3A4659', runeInk: '#00E5FF'
        },
        epic: {
            core: '#B25CFF', glass: '#DCC2FF', metal: '#D4A24C', ring: '#C9953E',
            stone: '#4B4457', seal: '#5A3A4E', runeInk: '#D9A7FF'
        },
        legendary: {
            core: '#FF3B6B', glass: '#FFC2D1', metal: '#E6B84C', ring: '#D49A3A',
            stone: '#3D3640', seal: '#6E2634', runeInk: '#FF7A9E'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const gemH = crystalHeight * S;
    const plinthH = 0.088 * S;
    const cradleTopY = plinthH + 0.042 * S;
    const rCore = 0.064 * S;
    const rShell = 0.080 * S;
    const gemBotY = cradleTopY - 0.018 * S;
    const coreY = gemBotY + gemH * 0.50;
    const gemTopY = gemBotY + gemH;
    const crownY = gemTopY + 0.022 * S;
    const rPlinth = 0.132 * S;
    const rMaxBody = hasRuneCage ? (rShell + 0.026 * S) : (rShell + 0.012 * S);
    const rRing1Inner = rMaxBody + 0.032 * S;
    const rRing1Outer = rRing1Inner + 0.014 * S;
    const rRing2Inner = rRing1Outer + 0.018 * S;
    const rRing2Outer = rRing2Inner + 0.013 * S;

    const L = strictLayout({
        S, gemH, plinthH, cradleTopY, rCore, rShell, gemBotY, coreY, gemTopY, crownY,
        rPlinth, rMaxBody, rRing1Inner, rRing1Outer, rRing2Inner, rRing2Outer,
        hasRuneCage, hasOrbitRings
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_cage_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orbit_ring', 'secondary_trim', {
        color: pal.ring, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matSeal = makeMat('mat_ward_seal', 'cloth_accent', {
        color: pal.seal, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCore = makeMat('mat_soul_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_gem_shell', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matPlinthRune = makeCanvasDecal('mat_plinth_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.78;
            const py = cy + Math.sin(a) * r * 0.78;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.80, cy + Math.sin(a) * r * 0.80);
            ctx.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
            ctx.stroke();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.20,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matWardGlyph = makeCanvasDecal('mat_ward_glyph_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.36, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_cage_metal) matByName.mat_cage_metal.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.ring);
        if (matByName.mat_ward_seal) matByName.mat_ward_seal.color.set(p.seal);
        if (matByName.mat_gem_shell) matByName.mat_gem_shell.color.set(p.glass);
        if (matByName.mat_soul_core) {
            matByName.mat_soul_core.color.set(g);
            setDayEmissive(matByName.mat_soul_core, g, 0.42);
            setNightEmissive(matByName.mat_soul_core, g, 1.45);
        }
        if (matByName.mat_plinth_rune_decal) {
            setDayEmissive(matByName.mat_plinth_rune_decal, g, 0.28);
            setNightEmissive(matByName.mat_plinth_rune_decal, g, 1.15);
        }
        if (matByName.mat_ward_glyph_decal) {
            setDayEmissive(matByName.mat_ward_glyph_decal, g, 0.22);
            setNightEmissive(matByName.mat_ward_glyph_decal, g, 0.95);
        }
    });

    // 1. Primary Stepped Octagonal Plinth & Claw Feet
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.04, 0.016 * S],
        [L.rPlinth * 0.90, 0.032 * S],
        [L.rPlinth * 0.78, L.plinthH * 0.56],
        [L.rPlinth * 0.88, L.plinthH * 0.82],
        [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('phylactery_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.79, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH * 0.76],
        [L.rPlinth * 0.94, L.plinthH * 0.90],
        [L.rPlinth * 0.83, L.plinthH * 0.94]
    ], 8));
    animGroup.add(makeMesh('phylactery_plinth_trim', plinthTrimGeo, matMetal));
    plinthTrimGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`phylactery_plinth_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(a) * (L.rPlinth * 0.92), 0.016 * S, Math.sin(a) * (L.rPlinth * 0.92));
        foot.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.44, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.34, L.plinthH + 0.018 * S],
        [L.rShell * 0.74, L.cradleTopY],
        [L.rShell * 0.52, L.cradleTopY],
        [0, L.plinthH + 0.012 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('phylactery_cradle_cup', cradleGeo, matMetal)));
    cradleGeo.dispose();

    mountSurfaceDecal('phylactery_plinth_rune', plinthMesh, matPlinthRune, [L.rPlinth * 1.38, L.rPlinth * 1.38], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Front ward seal plaque (+Z) & rear hinged clasp (-Z) for 360-degree storytelling
    const sealPlaqueGeo = makeRoundedBox(0.054 * S, 0.062 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const sealPlaque = markNamedPart(makeMesh('phylactery_ward_plaque', sealPlaqueGeo, matSeal));
    sealPlaque.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.88);
    sealPlaque.rotation.x = -0.14;
    animGroup.add(sealPlaque);
    sealPlaqueGeo.dispose();

    mountSurfaceDecal('phylactery_ward_glyph', sealPlaque, matWardGlyph, [0.042 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const rearClasp = makeMesh('phylactery_rear_clasp', rearClaspGeo, matMetal);
    rearClasp.position.set(0, L.plinthH * 0.54, -L.rPlinth * 0.86);
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [idx, rx] of [-0.014 * S, 0.014 * S].entries()) {
        const riv = makeMesh(`phylactery_rear_rivet_${idx + 1}`, rivetGeo, matStone);
        riv.position.set(rx, L.plinthH * 0.54, -L.rPlinth * 0.86 - 0.009 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 2. Hero Centerpiece: core_pivot (Faceted Soul Gem Core + Outer Glass Shell + Waist Filigree)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    });

    const coreHalfH = L.gemH * 0.42;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreHalfH],
        [L.rCore * 0.72, -coreHalfH * 0.45],
        [L.rCore, 0.012 * S],
        [L.rCore * 0.78, coreHalfH * 0.55],
        [0, coreHalfH]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('soul_gem_inner_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const shellHalfH = L.gemH * 0.50;
    const shellGeo = makeFaceted(makeLatheProfile([
        [0, -shellHalfH],
        [L.rShell * 0.76, -shellHalfH * 0.44],
        [L.rShell, 0.012 * S],
        [L.rShell * 0.78, shellHalfH * 0.52],
        [0, shellHalfH]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('soul_gem_outer_shell', shellGeo, matGlass, false)));
    shellGeo.dispose();

    const waistGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rShell * 0.94, -0.008 * S],
        [L.rShell * 1.12, 0.006 * S],
        [L.rShell * 1.12, 0.020 * S],
        [L.rShell * 0.94, 0.026 * S]
    ], 6)));
    corePivot.add(makeMesh('soul_gem_waist_band', waistGeo, matMetal));
    waistGeo.dispose();

    const waistStudGeo = new THREE.SphereGeometry(0.0075 * S, 6, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const stud = makeMesh(`soul_gem_waist_stud_${i + 1}`, waistStudGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rShell * 1.10, 0.012 * S, Math.sin(a) * L.rShell * 1.10);
        corePivot.add(stud);
    }
    waistStudGeo.dispose();

    const wispGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    for (const [wi, wx, wy, wz, ws] of [
        [1, 0.024, 0.032, 0.018, 1.0],
        [2, -0.026, -0.022, 0.016, 0.85],
        [3, 0.006, 0.048, -0.022, 0.75]
    ]) {
        const wisp = makeMesh(`soul_gem_wisp_${wi}`, wispGeo, matCore, false);
        wisp.position.set(wx * S, wy * S, wz * S);
        wisp.scale.setScalar(ws);
        wisp.userData.allowFloat = true;
        corePivot.add(wisp);
    }
    wispGeo.dispose();

    // 3. Structural Knob A: 4-Prong Gothic Rune Containment Cage & Spire Finial
    const evalShellR = (y) => {
        const localY = y - L.coreY;
        const norm = Math.min(1, Math.abs(localY) / shellHalfH);
        return L.rShell * (1 - 0.72 * norm * norm);
    };

    if (hasRuneCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = (L.plinthH * 0.80) + t * (L.crownY - L.plinthH * 0.80);
                const baseR = t < 0.14
                    ? L.rPlinth * 0.76
                    : (t > 0.88 ? L.rShell * 0.44 : evalShellR(y) + 0.018 * S);
                ribPts.push([c * baseR, y, s * baseR]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.0075 * S, 0.0065 * S], 12, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`phylactery_cage_rib_${i + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }

        const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.crownY - 0.014 * S],
            [L.rShell * 0.54, L.crownY - 0.014 * S],
            [L.rShell * 0.62, L.crownY + 0.004 * S],
            [L.rShell * 0.42, L.crownY + 0.022 * S],
            [0, L.crownY + 0.022 * S]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('phylactery_crown_collar', crownCollarGeo, matMetal)));
        crownCollarGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, L.crownY + 0.018 * S],
            [L.rShell * 0.30, L.crownY + 0.024 * S],
            [L.rShell * 0.16, L.crownY + 0.056 * S],
            [0, L.crownY + 0.092 * S]
        ], 6)));
        animGroup.add(markNamedPart(makeMesh('phylactery_crown_spire', spireGeo, matMetal)));
        spireGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.040 * S, 0.014 * S, 0.003 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const prong = makeMesh(`phylactery_crown_prong_${i + 1}`, prongGeo, matMetal);
            prong.position.set(Math.cos(a) * L.rShell * 0.44, L.crownY + 0.028 * S, Math.sin(a) * L.rShell * 0.44);
            prong.rotation.y = -a + Math.PI * 0.5;
            prong.rotation.x = 0.26;
            animGroup.add(prong);
        }
        prongGeo.dispose();
    }

    // 4. Structural Knob B: Dual Counter-Tilted Orbiting Astrolabe Rings
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.32, 0, 0.20] });
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1Inner, -0.007 * S],
            [L.rRing1Outer, -0.009 * S],
            [L.rRing1Outer, 0.009 * S],
            [L.rRing1Inner, 0.007 * S],
            [L.rRing1Inner, -0.007 * S]
        ], 24));
        const ring1Mesh = markNamedPart(makeMesh('phylactery_orbit_ring_1', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: -11, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.26, 0, -0.34] });
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2Inner, -0.006 * S],
            [L.rRing2Outer, -0.008 * S],
            [L.rRing2Outer, 0.008 * S],
            [L.rRing2Inner, 0.006 * S],
            [L.rRing2Inner, -0.006 * S]
        ], 24));
        const ring2Mesh = markNamedPart(makeMesh('phylactery_orbit_ring_2', ring2Geo, matRing));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const n1 = makeMesh(`ring_1_node_${idx + 1}`, nodeGeo, matCore, false);
            n1.position.set(sgn * (L.rRing1Outer + 0.004 * S), 0, 0);
            n1.userData.allowFloat = true;
            ring1Offset.add(n1);

            const n2 = makeMesh(`ring_2_node_${idx + 1}`, nodeGeo, matMetal);
            n2.position.set(0, 0, sgn * (L.rRing2Outer + 0.004 * S));
            n2.userData.allowFloat = true;
            ring2Offset.add(n2);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_phylactery_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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