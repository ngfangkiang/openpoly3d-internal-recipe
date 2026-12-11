// Asset: mana_regeneration_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mana_regeneration_orb',
    name: 'Mana Regeneration Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mana_restore', 'arcane_relic'],
    sceneTags: ['mana', 'orb', 'regeneration', 'powerup', 'pickup', 'arcane', 'magic', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadiusScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasRuneCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Mana Orb',
            values: { rarity: 'epic', accentColor: '', orbRadiusScale: 1.0, ringCount: 2, hasRuneCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Mana Vessel',
            values: { rarity: 'rare', accentColor: '', orbRadiusScale: 0.84, ringCount: 0, hasRuneCrest: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Archmage Orb',
            values: { rarity: 'legendary', accentColor: '', orbRadiusScale: 1.20, ringCount: 2, hasRuneCrest: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overcharged Night Surge',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadiusScale: 1.05, ringCount: 2, hasRuneCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Astrolabe Core',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', orbRadiusScale: 0.94, ringCount: 1, hasRuneCrest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['health_restoration_orb', 'arcane_speed_boost_prism', 'golden_elixir_flask', 'arcane_mana_well_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusScale = clamp(options.orbRadiusScale, 0.82, 1.22, 1.0);
    const ringCount = clampInt(options.ringCount, 0, 2, 2);
    const hasRuneCrest = options.hasRuneCrest !== undefined ? Boolean(options.hasRuneCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadiusScale, ringCount, hasRuneCrest, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { stone: '#465060', metal: '#B8C4D0', trim: '#294978', core: '#00D4FF', swirl: '#1E64D8' },
        epic: { stone: '#423E54', metal: '#D4A24C', trim: '#3B2C66', core: '#26E0FF', swirl: '#5844E6' },
        legendary: { stone: '#3D3542', metal: '#E6B84C', trim: '#632844', core: '#38F2FF', swirl: '#8A3FFC' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const swirlHex = resolveHex(accentColor, pal.swirl);

    const rOrb = 0.132 * S * orbRadiusScale;
    const baseH = 0.088 * S;
    const L = strictLayout({
        S,
        rBase: 0.128 * S,
        baseH,
        rOrb,
        orbCenterY: baseH + rOrb + 0.044 * S,
        rCore: rOrb * 0.44,
        rSwirl: rOrb * 0.68,
        rRing1: rOrb + 0.042 * S,
        rRing2: rOrb + 0.070 * S,
        rTube: 0.0085 * S
    });

    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orb_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_orb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSwirl = makeMat('mat_orb_swirl', 'primary_surface', {
        color: swirlHex, roughness: 0.16, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_orb_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2740';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#38F2FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.44, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.44, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#B8FCFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MP', cx, cy + r * 0.34, r * 0.7);
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.9 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const sHex = rHex(applied.accentColor, p.swirl);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_ring_metal) matByName.mat_orb_ring_metal.color.set(p.metal);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(cHex);
            setDayEmissive(matByName.mat_orb_core, cHex, 0.45);
            setNightEmissive(matByName.mat_orb_core, cHex, 1.45);
        }
        if (matByName.mat_orb_swirl) {
            matByName.mat_orb_swirl.color.set(sHex);
            setDayEmissive(matByName.mat_orb_swirl, cHex, 0.24);
            setNightEmissive(matByName.mat_orb_swirl, cHex, 0.95);
        }
        if (matByName.mat_orb_rune_decal) {
            setDayEmissive(matByName.mat_orb_rune_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_orb_rune_decal, cHex, 0.90);
        }
    });

    const evalOrbR = (y) => {
        const dy = y - L.orbCenterY;
        const sq = L.rOrb * L.rOrb - dy * dy;
        return sq > 0 ? Math.sqrt(sq) : 0;
    };

    // 1. Sculpted Multi-Tier Arcane Pedestal
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, 0.018 * S],
        [L.rBase * 0.88, 0.036 * S],
        [L.rBase * 0.84, L.baseH * 0.74],
        [L.rBase * 0.92, L.baseH * 0.90],
        [L.rBase * 0.78, L.baseH],
        [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pedestal_stone_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.baseH - 0.004 * S],
        [L.rBase * 0.72, L.baseH - 0.004 * S],
        [L.rBase * 0.70, L.baseH + 0.012 * S],
        [0, L.baseH + 0.012 * S]
    ], 16);
    animGroup.add(makeMesh('pedestal_velvet_inlay', velvetGeo, matTrim));
    velvetGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, L.baseH * 0.74],
        [L.rBase * 0.98, L.baseH * 0.78],
        [L.rBase * 0.98, L.baseH * 0.94],
        [L.rBase * 0.80, L.baseH + 0.008 * S],
        [L.rBase * 0.72, L.baseH + 0.008 * S],
        [L.rBase * 0.72, L.baseH * 0.76]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pedestal_brass_collar', rimGeo, matMetal)));
    rimGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.048 * S, 0.007 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`pedestal_corner_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(ang) * L.rBase * 0.86, 0.014 * S, Math.sin(ang) * L.rBase * 0.86);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Calyx Cradle Cup & 4 Curved Embracing Claws (strictly outside evalOrbR(y) + 0.008 * S)
    const cupBotY = L.baseH - 0.006 * S;
    const cupTopY = L.orbCenterY - L.rOrb * 0.86;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cupBotY],
        [L.rBase * 0.44, cupBotY],
        [L.rBase * 0.34, cupBotY + (cupTopY - cupBotY) * 0.48],
        [L.rOrb * 0.56, cupTopY],
        [L.rOrb * 0.46, cupTopY + 0.010 * S],
        [0, cupTopY + 0.004 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_cradle_chalice', cupGeo, matMetal)));
    cupGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [];
        const y0 = L.baseH * 0.72;
        const y1 = L.orbCenterY + L.rOrb * 0.14;
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const y = y0 + (y1 - y0) * t;
            const orbRAtY = evalOrbR(y);
            const rBaseBlend = L.rBase * 0.76 * (1 - t) + (L.rOrb * 0.92) * t;
            const r = Math.max(rBaseBlend, orbRAtY + 0.009 * S);
            clawPts.push([c * r, y, s * r]);
        }
        const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S], 12, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // 3. Outer Crystal Sphere & North-Pole Finial Cap
    const outerGlassGeo = new THREE.SphereGeometry(L.rOrb, 24, 18);
    const outerGlassMesh = makeMesh('orb_outer_crystal', outerGlassGeo, matGlass, false);
    outerGlassMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(markNamedPart(outerGlassMesh));
    outerGlassGeo.dispose();

    const finialBotY = L.orbCenterY + L.rOrb - 0.010 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, finialBotY],
        [L.rOrb * 0.26, finialBotY],
        [L.rOrb * 0.20, finialBotY + 0.016 * S],
        [L.rOrb * 0.09, finialBotY + 0.030 * S],
        [L.rOrb * 0.13, finialBotY + 0.042 * S],
        [0, finialBotY + 0.056 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('orb_crown_finial', finialGeo, matMetal)));
    finialGeo.dispose();

    // 4. Articulated Energy Core Pivot (core_pivot) with Faceted Crystal, Mana Swirl & Motes
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 16,
            spinAxis: 'y',
            bobAmpMeters: 0.010 * S,
            bobHz: 0.85
        }
    });

    const rawCrystalGeo = makeLatheProfile([
        [0, -L.rCore * 1.28],
        [L.rCore * 0.82, -L.rCore * 0.16],
        [L.rCore * 0.88, L.rCore * 0.18],
        [0, L.rCore * 1.32]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo, true), 0.18);
    const crystalMesh = makeMesh('mana_core_crystal', crystalGeo, matCore, false);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(crystalMesh));
    crystalGeo.dispose();

    const swirlPts = [];
    for (let k = 0; k <= 18; k++) {
        const t = k / 18;
        const ang = t * Math.PI * 2.4;
        const y = (-0.58 + t * 1.16) * L.rOrb;
        const r = L.rSwirl * (0.68 + 0.32 * Math.sin(t * Math.PI));
        swirlPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.003 * S, 0.011 * S, 0.012 * S, 0.003 * S], 22, 6, { profile: 'ribbon', aspect: 1.5 });
    const swirlMesh = makeMesh('mana_inner_vortex', swirlGeo, matSwirl, false);
    swirlMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(swirlMesh));
    swirlGeo.dispose();

    const moteGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.42, 0.30, 0.28, 1.0],
        [2, -0.38, -0.26, 0.32, 0.85],
        [3, 0.24, -0.38, -0.36, 0.90],
        [4, -0.30, 0.36, -0.28, 0.78]
    ]) {
        const mote = makeMesh(`mana_energy_mote_${mi}`, moteGeo, matCore, false);
        mote.position.set(mx * L.rOrb, my * L.rOrb, mz * L.rOrb);
        mote.scale.setScalar(ms);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Rune Crest, Rear Boss & Collar Rivets (hasRuneCrest)
    if (hasRuneCrest) {
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.018 * S, 0.008 * S, { segments: 2, smoothness: 2.4, flatAxes: ['z'] }));
        const frontBoss = makeMesh('pedestal_front_crest', plaqueGeo, matMetal);
        frontBoss.position.set(0, L.baseH * 0.48, L.rBase * 0.86);
        animGroup.add(markNamedPart(frontBoss));
        mountSurfaceDecal('pedestal_rune_decal', frontBoss, matRuneDecal, [0.048 * S, 0.048 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const rearBoss = makeMesh('pedestal_rear_crest', plaqueGeo, matMetal);
        rearBoss.position.set(0, L.baseH * 0.48, -L.rBase * 0.86);
        animGroup.add(rearBoss);
        plaqueGeo.dispose();

        const rearGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0), true));
        const rearGem = makeMesh('pedestal_rear_gem', rearGemGeo, matCore, false);
        rearGem.position.set(0, L.baseH * 0.48, -L.rBase * 0.95);
        rearGem.scale.set(1.0, 1.25, 0.6);
        animGroup.add(rearGem);
        rearGemGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const stud = makeMesh(`pedestal_collar_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.cos(ang) * L.rBase * 0.97, L.baseH * 0.86, Math.sin(ang) * L.rBase * 0.97);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 6. Orbiting Astrolabe Rings (ring_1_pivot / ring_2_pivot, zeroed pivots with offset tilts)
    if (ringCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.20] });

        const r1In = L.rRing1 - L.rTube;
        const r1Out = L.rRing1 + L.rTube;
        const h1 = 0.007 * S;
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [r1In, -h1 * 0.65], [r1Out, -h1], [r1Out + 0.003 * S, 0],
            [r1Out, h1], [r1In, h1 * 0.65], [r1In, -h1 * 0.65]
        ], 28));
        const ring1Mesh = makeMesh('orb_astrolabe_ring_1', ring1Geo, matRing);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ring1Mesh));
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0), true));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const pip = makeMesh(`ring_1_rune_node_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(ang) * (r1Out + 0.004 * S), 0, Math.sin(ang) * (r1Out + 0.004 * S));
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    if (ringCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.35, -0.28] });

        const r2In = L.rRing2 - L.rTube * 0.9;
        const r2Out = L.rRing2 + L.rTube * 0.9;
        const h2 = 0.006 * S;
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [r2In, -h2 * 0.65], [r2Out, -h2], [r2Out + 0.0025 * S, 0],
            [r2Out, h2], [r2In, h2 * 0.65], [r2In, -h2 * 0.65]
        ], 30));
        const ring2Mesh = makeMesh('orb_astrolabe_ring_2', ring2Geo, matRing);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(markNamedPart(ring2Mesh));
        ring2Geo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.4));
        for (let i = 0; i < 2; i++) {
            const sgn = i === 0 ? 1 : -1;
            const fin = makeMesh(`ring_2_anchor_fin_${i + 1}`, finGeo, matMetal);
            fin.position.set(0, 0, sgn * (r2Out + 0.006 * S));
            fin.userData.allowFloat = true;
            ring2Offset.add(fin);
        }
        finGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mana_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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