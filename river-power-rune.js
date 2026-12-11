// Asset: river_power_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Collectible MOBA-style River Power Rune: faceted glowing hydro-crystal hovering over a carved basalt water basin with brass wave prongs and counter-rotating astrolabe rings.

export const meta = {
    id: 'river_power_rune',
    name: 'River Power Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.32,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'powerup_buff', 'arcane_relic'],
    sceneTags: ['rune', 'river', 'powerup', 'pickup', 'moba', 'crystal', 'arcane', 'water', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        runeType: { type: 'select', group: 'style', default: 'surge', options: ['surge', 'haste', 'regen', 'arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasPlinthClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'River Surge Rune',
            values: { runeType: 'surge', accentColor: '', crystalHeight: 1.0, hasOrbitRings: true, hasPlinthClaws: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Creek Shard',
            values: { runeType: 'regen', accentColor: '', crystalHeight: 0.80, hasOrbitRings: false, hasPlinthClaws: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Elder River Sovereign',
            values: { runeType: 'arcane', accentColor: '', crystalHeight: 1.25, hasOrbitRings: true, hasPlinthClaws: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Surge Glow',
            values: { runeType: 'surge', accentColor: '#00F0FF', crystalHeight: 1.05, hasOrbitRings: true, hasPlinthClaws: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Haste Obelisk',
            values: { runeType: 'haste', accentColor: '#FF3B6B', crystalHeight: 1.15, hasOrbitRings: true, hasPlinthClaws: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['river_bounty_coin', 'arcane_mana_crystal', 'ancient_river_shrine', 'tidal_healing_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, setAppliedOptions,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, finalizeAsset
    } = K;

    const runeType = pick(options.runeType, ['surge', 'haste', 'regen', 'arcane'], 'surge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.78, 1.28, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasPlinthClaws = options.hasPlinthClaws !== undefined ? Boolean(options.hasPlinthClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ runeType, accentColor, crystalHeight, hasOrbitRings, hasPlinthClaws, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const PALETTES = {
        surge: { core: '#00E5FF', glass: '#8FD3F4', water: '#1C7AA8', stone: '#687380', slate: '#3D4754', metal: '#D4A24C' },
        haste: { core: '#FF3B6B', glass: '#FF9BB3', water: '#8E2846', stone: '#5F5A62', slate: '#36333B', metal: '#E0A842' },
        regen: { core: '#2EE58D', glass: '#9AF5CA', water: '#1F7A5A', stone: '#627368', slate: '#39473F', metal: '#C4934A' },
        arcane: { core: '#A371F7', glass: '#D0B8FF', water: '#4E3996', stone: '#66687E', slate: '#3A3C4F', metal: '#B8C4D0' }
    };
    const pal = PALETTES[runeType] || PALETTES.surge;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.125 * S;
    const crystalH = 0.235 * S * crystalHeight;
    const coreCenterY = plinthH + 0.195 * S * crystalHeight;
    const L = strictLayout({
        S,
        plinthH,
        rBase: 0.178 * S,
        rPlinthMid: 0.154 * S,
        rPlinthTop: 0.134 * S,
        rBasin: 0.102 * S,
        waterY: plinthH - 0.006 * S,
        crystalH,
        rCrystal: 0.072 * S,
        coreCenterY,
        rRing1In: 0.148 * S,
        rRing1Out: 0.165 * S,
        rRing2In: 0.176 * S,
        rRing2Out: 0.190 * S,
        clawTopY: plinthH + 0.068 * S
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm',
        aoBottom: 0.58,
        aoTop: 1.0
    });
    const matSlate = makeMat('mat_rune_slate', 'secondary_trim', {
        color: pal.slate,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.60,
        aoTop: 1.0
    });
    const matWater = makeMat('mat_river_pool', 'primary_surface', {
        color: pal.water,
        roughness: 0.10,
        metalness: 0.14,
        aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matRingMetal = makeMat('mat_rune_ring_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rune_aura_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false,
        renderOrder: 2,
        aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.38 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    const matSigilDecal = makeCanvasDecal('mat_rune_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        const bgGrad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
        bgGrad.addColorStop(0, 'rgba(20, 44, 62, 0.92)');
        bgGrad.addColorStop(1, 'rgba(14, 24, 34, 0.96)');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.026;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.28, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.28, cy);
        ctx.closePath();
        ctx.stroke();

        for (const yOff of [-0.14, 0.14]) {
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.58, cy + r * yOff);
            ctx.quadraticCurveTo(cx - r * 0.28, cy + r * (yOff - 0.16), cx, cy + r * yOff);
            ctx.quadraticCurveTo(cx + r * 0.28, cy + r * (yOff + 0.16), cx + r * 0.58, cy + r * yOff);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.15,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.runeType] || PALETTES.surge;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_slate) matByName.mat_rune_slate.color.set(p.slate);
        if (matByName.mat_river_pool) matByName.mat_river_pool.color.set(p.water);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        if (matByName.mat_rune_ring_metal) matByName.mat_rune_ring_metal.color.set(p.metal);
        if (matByName.mat_rune_aura_glass) matByName.mat_rune_aura_glass.color.set(p.glass);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.42);
            setNightEmissive(matByName.mat_rune_core, g, 1.38);
        }
        if (matByName.mat_rune_sigil_decal) {
            setDayEmissive(matByName.mat_rune_sigil_decal, g, 0.35);
            setNightEmissive(matByName.mat_rune_sigil_decal, g, 1.15);
        }
    });

    // ---- Primary Grounded River Stone Plinth ----
    const footingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 0.98, 0.028 * S],
        [L.rPlinthMid, 0.044 * S],
        [L.rPlinthTop, L.plinthH - 0.012 * S],
        [L.rBasin + 0.016 * S, L.plinthH],
        [L.rBasin, L.plinthH],
        [L.rBasin * 0.96, L.waterY - 0.012 * S],
        [0, L.waterY - 0.012 * S]
    ], 8)));
    const plinthMesh = makeMesh('river_stone_plinth', footingGeo, matStone);
    animGroup.add(markNamedPart(plinthMesh));
    footingGeo.dispose();

    const slateTrimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rBase * 0.985, 0.008 * S],
        [L.rBase * 1.035, 0.012 * S],
        [L.rBase * 1.025, 0.032 * S],
        [L.rPlinthMid * 0.98, 0.040 * S]
    ], 8)));
    animGroup.add(makeMesh('plinth_lower_slate_band', slateTrimGeo, matSlate));
    slateTrimGeo.dispose();

    const basinRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBasin * 0.99, L.plinthH - 0.004 * S],
        [L.rBasin + 0.018 * S, L.plinthH - 0.004 * S],
        [L.rBasin + 0.014 * S, L.plinthH + 0.009 * S],
        [L.rBasin * 1.01, L.plinthH + 0.009 * S]
    ], 16));
    animGroup.add(makeMesh('plinth_basin_brass_rim', basinRimGeo, matMetal));
    basinRimGeo.dispose();

    const waterDiscGeo = makeLatheProfile([
        [0, L.waterY - 0.008 * S],
        [L.rBasin * 0.99, L.waterY - 0.008 * S],
        [L.rBasin * 0.99, L.waterY],
        [0, L.waterY]
    ], 20);
    const waterMesh = makeMesh('river_basin_water', waterDiscGeo, matWater, false);
    animGroup.add(markNamedPart(waterMesh));
    waterDiscGeo.dispose();

    mountSurfaceDecal('basin_water_sigil_decal', waterMesh, matSigilDecal, [L.rBasin * 1.38, L.rBasin * 1.38], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        parent: animGroup
    });

    for (const [ri, rRip, hRip] of [[1, 0.056 * S, 0.0045 * S], [2, 0.082 * S, 0.0035 * S]]) {
        const ripGeo = makeLatheProfile([
            [rRip - 0.005 * S, L.waterY - 0.002 * S],
            [rRip, L.waterY + hRip],
            [rRip + 0.005 * S, L.waterY - 0.002 * S]
        ], 20);
        animGroup.add(makeMesh(`basin_water_ripple_${ri}`, ripGeo, matWater, false));
        ripGeo.dispose();
    }

    // 4 Corner Stone Buttresses + Brass Rivets + Cardinal Compass Pips
    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.052 * S, 0.010 * S, 2, 2.35, 0.82));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const cornerAng = (i * 0.5 + 0.25) * Math.PI;
        const bx = Math.cos(cornerAng) * (L.rPlinthMid - 0.008 * S);
        const bz = Math.sin(cornerAng) * (L.rPlinthMid - 0.008 * S);
        const butt = makeMesh(`plinth_corner_buttress_${i + 1}`, buttGeo, matSlate);
        butt.position.set(bx, 0.044 * S, bz);
        butt.rotation.y = -cornerAng + Math.PI * 0.5;
        butt.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(butt);

        const riv = makeMesh(`plinth_corner_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(cornerAng) * (L.rPlinthMid + 0.014 * S), 0.064 * S, Math.sin(cornerAng) * (L.rPlinthMid + 0.014 * S));
        animGroup.add(riv);

        const cardAng = i * Math.PI * 0.5;
        const pip = makeMesh(`plinth_compass_pip_${i + 1}`, pipGeo, matMetal);
        pip.position.set(Math.cos(cardAng) * (L.rBasin + 0.016 * S), L.plinthH + 0.007 * S, Math.sin(cardAng) * (L.rBasin + 0.016 * S));
        pip.rotation.y = -cardAng;
        animGroup.add(pip);
    }
    buttGeo.dispose();
    rivetGeo.dispose();
    pipGeo.dispose();

    // Front (+Z) & Back (-Z) Sculpted Rune Medallions
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.036 * S, -0.012 * S],
        [0.036 * S, 0.008 * S],
        [0.031 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 16));
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bezel = makeMesh(`plinth_medallion_${tag}`, bezelGeo, matMetal);
        bezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bezel.position.set(0, L.plinthH * 0.52, zSign * (L.rPlinthMid - 0.010 * S));
        animGroup.add(bezel);
        mountSurfaceDecal(`plinth_medallion_decal_${tag}`, bezel, matSigilDecal, [0.052 * S, 0.052 * S], {
            face: faceName,
            shape: 'circle',
            surfaceOffset: 0.0035 * S,
            parent: animGroup
        });
    }
    bezelGeo.dispose();

    // ---- Secondary Structure: Sculpted River-Bronze Wave Cradle Prongs ----
    if (hasPlinthClaws) {
        const clawCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4));
        const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.015 * S, 0.010 * S],
            [0.010 * S, 0.030 * S],
            [0, 0.044 * S]
        ], 6)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const pts = [
                [c * (L.rPlinthTop * 0.78), L.plinthH * 0.65, s * (L.rPlinthTop * 0.78)],
                [c * (L.rPlinthTop * 1.04), L.plinthH + 0.010 * S, s * (L.rPlinthTop * 1.04)],
                [c * (L.rPlinthTop * 1.10), L.plinthH + 0.038 * S, s * (L.rPlinthTop * 1.10)],
                [c * (L.rPlinthTop * 0.94), L.clawTopY, s * (L.rPlinthTop * 0.94)]
            ];
            const prongGeo = makeTaperedTube(pts, [0.015 * S, 0.013 * S, 0.010 * S, 0.007 * S], 12, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`plinth_wave_prong_${i + 1}`, prongGeo, matMetal));
            prongGeo.dispose();

            const collar = makeMesh(`plinth_prong_collar_${i + 1}`, clawCollarGeo, matSlate);
            collar.position.set(c * (L.rPlinthTop * 0.92), L.plinthH * 0.96, s * (L.rPlinthTop * 0.92));
            collar.rotation.y = -ang;
            animGroup.add(collar);

            const tip = makeMesh(`plinth_prong_tip_${i + 1}`, clawTipGeo, matMetal);
            tip.position.set(c * (L.rPlinthTop * 0.94), L.clawTopY - 0.006 * S, s * (L.rPlinthTop * 0.94));
            tip.rotation.y = -ang;
            tip.rotation.z = 0.28;
            animGroup.add(tip);
        }
        clawCollarGeo.dispose();
        clawTipGeo.dispose();
    }

    // ---- Hero Energy Core Pivot (Floating Faceted River Rune Crystal) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const halfCH = L.crystalH * 0.5;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCH],
        [L.rCrystal * 0.56, -halfCH * 0.56],
        [L.rCrystal, -halfCH * 0.08],
        [L.rCrystal * 0.96, halfCH * 0.14],
        [L.rCrystal * 0.60, halfCH * 0.62],
        [0, halfCH]
    ], 6)));
    const coreCrystal = makeMesh('rune_core_crystal', crystalGeo, matCore, false);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreCrystal));
    crystalGeo.dispose();

    const auraGeo = makeFaceted(makeLatheProfile([
        [0, -halfCH * 1.12],
        [L.rCrystal * 0.70, -halfCH * 0.58],
        [L.rCrystal * 1.18, 0],
        [L.rCrystal * 0.72, halfCH * 0.64],
        [0, halfCH * 1.12]
    ], 6));
    const auraShell = makeMesh('rune_aura_shell', auraGeo, matGlass, false);
    auraShell.userData.allowFloat = true;
    corePivot.add(auraShell);
    auraGeo.dispose();

    const beltGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCrystal * 0.92, -0.020 * S],
        [L.rCrystal * 1.12, -0.014 * S],
        [L.rCrystal * 1.12, 0.014 * S],
        [L.rCrystal * 0.92, 0.020 * S]
    ], 6)));
    const runeBelt = makeMesh('rune_equatorial_collar', beltGeo, matMetal);
    runeBelt.userData.allowFloat = true;
    corePivot.add(runeBelt);
    beltGeo.dispose();

    const spireCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCrystal * 0.48, 0.008 * S],
        [L.rCrystal * 0.36, 0.032 * S],
        [0, 0.048 * S]
    ], 6)));
    const topCap = makeMesh('rune_crown_finial', spireCapGeo, matMetal);
    topCap.position.set(0, halfCH - 0.026 * S, 0);
    topCap.userData.allowFloat = true;
    corePivot.add(topCap);

    const botCap = makeMesh('rune_tail_finial', spireCapGeo, matMetal);
    botCap.position.set(0, -halfCH + 0.026 * S, 0);
    botCap.rotation.z = Math.PI;
    botCap.userData.allowFloat = true;
    corePivot.add(botCap);
    spireCapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`rune_belt_gem_${i + 1}`, studGeo, matCore, false);
        stud.position.set(Math.cos(a) * L.rCrystal * 1.10, 0, Math.sin(a) * L.rCrystal * 1.10);
        stud.userData.allowFloat = true;
        corePivot.add(stud);
    }
    studGeo.dispose();

    // 2 Asymmetric Floating Crystal Splinters
    const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.036 * S],
        [0.015 * S, -0.006 * S],
        [0.013 * S, 0.012 * S],
        [0, 0.042 * S]
    ], 5)));
    for (const [si, sx, sy, sz, rx, rz, sc] of [
        [1, 0.094 * S, 0.038 * S, 0.042 * S, 0.14, -0.22, 1.0],
        [2, -0.088 * S, -0.046 * S, -0.048 * S, -0.18, 0.26, 0.82]
    ]) {
        const spl = makeMesh(`rune_floating_splinter_${si}`, splinterGeo, matCore, false);
        spl.position.set(sx, sy, sz);
        spl.rotation.set(rx, si * 1.2, rz);
        spl.scale.setScalar(sc);
        spl.userData.allowFloat = true;
        corePivot.add(spl);
    }
    splinterGeo.dispose();

    // ---- Orbiting Pickup Astrolabe Rings (Zeroed Pivots + Tilt Sunk into Offsets) ----
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });

        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1In, -0.008 * S],
            [L.rRing1Out, -0.006 * S],
            [L.rRing1Out, 0.006 * S],
            [L.rRing1In, 0.008 * S],
            [L.rRing1In, -0.008 * S]
        ], 28));
        const ring1Mesh = makeMesh('orbit_ring_inner', ring1Geo, matRingMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const rMid1 = (L.rRing1In + L.rRing1Out) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pearl = makeMesh(`orbit_inner_pearl_${i + 1}`, pearlGeo, matCore, false);
            pearl.position.set(Math.cos(a) * rMid1, 0, Math.sin(a) * rMid1);
            pearl.userData.allowFloat = true;
            ring1Offset.add(pearl);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        markNamedPart(ring2Pivot);
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.40, 0, -0.26] });

        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2In, -0.0065 * S],
            [L.rRing2Out, -0.0045 * S],
            [L.rRing2Out, 0.0045 * S],
            [L.rRing2In, 0.0065 * S],
            [L.rRing2In, -0.0065 * S]
        ], 30));
        const ring2Mesh = makeMesh('orbit_ring_outer', ring2Geo, matRingMetal);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, -0.005 * S],
            [0.016 * S, -0.004 * S],
            [0.024 * S, 0.006 * S],
            [-0.006 * S, 0.010 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
        const rMid2 = (L.rRing2In + L.rRing2Out) * 0.5;
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3;
            const fin = makeMesh(`orbit_outer_wave_fin_${i + 1}`, finGeo, matRingMetal);
            fin.position.set(Math.cos(a) * L.rRing2Out, 0, Math.sin(a) * L.rRing2Out);
            fin.rotation.y = -a;
            fin.userData.allowFloat = true;
            ring2Offset.add(fin);

            const op = makeMesh(`orbit_outer_pearl_${i + 1}`, pearlGeo, matCore, false);
            const pa = a + Math.PI / 3;
            op.position.set(Math.cos(pa) * rMid2, 0, Math.sin(pa) * rMid2);
            op.scale.setScalar(0.85);
            op.userData.allowFloat = true;
            ring2Offset.add(op);
        }
        finGeo.dispose();
        pearlGeo.dispose();
    }

    // ---- Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_rune_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addCollider({
        name: 'col_rune_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.rBase * 0.96, L.plinthH * 0.5, L.rBase * 0.96],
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