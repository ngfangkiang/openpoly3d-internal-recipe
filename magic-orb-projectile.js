// Asset: magic_orb_projectile | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-stage arcane orb projectile: dual-layer crystal orb warhead, gilded runic collar, tapered conduit tail, canted crystal vanes & recessed thruster.
export const meta = {
    id: 'magic_orb_projectile',
    name: 'Arcane Magic Orb Projectile',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'magic', 'orb', 'arcane', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        element: { type: 'select', group: 'style', default: 'arcane', options: ['arcane', 'solar', 'frost', 'void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.42, max: 0.74, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Orb',
            values: { element: 'arcane', accentColor: '', tailLength: 0.58, finCount: 4, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Dart Orb',
            values: { element: 'frost', accentColor: '', tailLength: 0.42, finCount: 3, hasOrbitRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Solar Comet',
            values: { element: 'solar', accentColor: '', tailLength: 0.74, finCount: 6, hasOrbitRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Void Eclipse Surge',
            values: { element: 'void', accentColor: '#FF3B6B', tailLength: 0.62, finCount: 4, hasOrbitRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Five-Vane Astral Bolt',
            values: { element: 'solar', accentColor: '#00E5FF', tailLength: 0.50, finCount: 5, hasOrbitRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arcane_spell_staff', 'crystal_mana_flask', 'arcane_vortex_rune', 'astral_mage_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const element = pick(options.element, ['arcane', 'solar', 'frost', 'void'], 'arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.42, 0.74, 0.58);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ element, accentColor, tailLength, finCount, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        arcane: { body: '#363258', metal: '#D4A24C', darkMetal: '#3A414A', wrap: '#5A3A22', stone: '#686E82', glass: '#A7D8FF', glow: '#00E5FF', halo: '#7C4DFF' },
        solar: { body: '#6E2B34', metal: '#E6B84C', darkMetal: '#44363A', wrap: '#6E4726', stone: '#7C706A', glass: '#FFE3A8', glow: '#FF9E2C', halo: '#FF5722' },
        frost: { body: '#2B4C72', metal: '#C4D2E0', darkMetal: '#3A4A5C', wrap: '#445264', stone: '#7A8899', glass: '#C6F1FF', glow: '#38E8FF', halo: '#2F6FD6' },
        void: { body: '#2C223D', metal: '#B8A2D6', darkMetal: '#2E2B38', wrap: '#462D42', stone: '#5A5568', glass: '#E0B8FF', glow: '#FF3B6B', halo: '#8E24AA' }
    };
    const pal = PALETTES[element] || PALETTES.arcane;
    const glowHex = resolveHex(accentColor, pal.glow);

    const orbR = 0.132 * S;
    const collarLen = 0.105 * S;
    const tailLenS = tailLength * S;
    const prowLen = 0.088 * S;
    const totalSpan = prowLen + orbR * 2 + tailLenS;
    const orbZ = totalSpan * 0.5 - prowLen - orbR;
    const collarFrontZ = orbZ - orbR * 0.72;
    const collarRearZ = collarFrontZ - collarLen;
    const tailRearZ = collarRearZ - tailLenS + collarLen * 0.65;
    const noseZ = orbZ + orbR + prowLen * 0.92;
    const tailZ = tailRearZ - 0.055 * S;

    const L = strictLayout({
        S,
        rOrb: orbR,
        rCore: orbR * 0.54,
        rCollar: orbR * 0.68,
        rTailFront: 0.044 * S,
        rTailRear: 0.022 * S,
        rNozzle: 0.036 * S,
        rOrbitInner: orbR * 1.30,
        rOrbitOuter: orbR * 1.56,
        collarLen,
        tailLen: tailLenS,
        prowLen,
        vaneLen: Math.min(0.22 * S, tailLenS * 0.44),
        orbZ,
        collarFrontZ,
        collarRearZ,
        tailRearZ,
        noseZ,
        tailZ
    });

    const matBody = makeMat('mat_orb_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDarkMetal = makeMat('mat_orb_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_orb_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.76, metalness: 0.02, microKind: 'leather', aoAxis: 'uniform'
    });
    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
        aoAxis: 'uniform', renderOrder: 6
    });
    const matGlow = makeMat('mat_orb_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const plumeTex = makeVfxAlphaGradient('vertical_fade', {
        size: 128, colorRamp: [glowHex, pal.halo, pal.body, '#FFFFFF']
    });
    const matHalo = makeMat('mat_orb_plume_halo', 'emissive_core', {
        color: pal.halo, map: plumeTex, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.10 : 0.35,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.10,
        aoAxis: 'uniform', renderOrder: 7
    });

    const matRuneDecal = makeCanvasDecal('mat_orb_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 14, w - 20, h - 28);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 22);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 22);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, 6, 0, Math.PI * 2);
        ctx2d.arc(w * 0.82, h * 0.5, 6, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 128, roughness: 0.28, metalness: 0.22,
        tint: glowHex, emissive: glowHex,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.element] || PALETTES.arcane;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orb_body) matByName.mat_orb_body.color.set(p.body);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_dark_metal) matByName.mat_orb_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_orb_wrap) matByName.mat_orb_wrap.color.set(p.wrap);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(g);
            setDayEmissive(matByName.mat_orb_core, g, 0.45);
            setNightEmissive(matByName.mat_orb_core, g, 1.55);
        }
        if (matByName.mat_orb_plume_halo) {
            matByName.mat_orb_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_orb_plume_halo, p.halo, 0.35);
            setNightEmissive(matByName.mat_orb_plume_halo, p.halo, 1.10);
        }
        if (matByName.mat_orb_rune_decal) {
            matByName.mat_orb_rune_decal.color.set(g);
            setDayEmissive(matByName.mat_orb_rune_decal, g, 0.30);
            setNightEmissive(matByName.mat_orb_rune_decal, g, 1.25);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.orbZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Stage 1: Dual-Layer Arcane Crystal Orb Warhead + Sculpted Cage Prongs & Prow Tip
    const orbProfile = [];
    for (let i = 0; i <= 14; i++) {
        const theta = (i / 14) * Math.PI;
        const r = Math.sin(theta) * L.rOrb;
        const y = -Math.cos(theta) * L.rOrb * 1.06;
        orbProfile.push([i === 0 || i === 14 ? 0 : r, y]);
    }
    const orbShellGeo = makeLatheProfile(orbProfile, 20);
    orbShellGeo.rotateX(Math.PI * 0.5);
    const orbShell = markNamedPart(makeMesh('proj_orb_shell', orbShellGeo, matGlass, false));
    orbShell.position.set(0, 0, L.orbZ);
    spinPivot.add(orbShell);
    orbShellGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    coreCrystalGeo.scale(0.86, 0.86, 1.28);
    const coreCrystal = markNamedPart(makeMesh('proj_orb_core_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.008 * S, 8, 18);
    const coreBand = makeMesh('proj_orb_core_band', coreBandGeo, matMetal, false);
    coreBand.rotation.set(Math.PI * 0.32, Math.PI * 0.18, 0);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    const prowGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.prowLen, 0.046 * S, 0.056 * S, 0.022 * S, 0.45), 0.16);
    prowGeo.rotateX(Math.PI * 0.5);
    const prowTip = markNamedPart(makeMesh('proj_orb_prow_tip', prowGeo, matMetal));
    prowTip.position.set(0, 0, L.orbZ + L.rOrb * 0.86);
    spinPivot.add(prowTip);
    prowGeo.dispose();

    const prongPts = [
        [0, L.rCollar * 0.84, L.collarFrontZ - 0.014 * S],
        [0, L.rOrb * 0.96, L.orbZ - L.rOrb * 0.42],
        [0, L.rOrb * 1.07, L.orbZ + L.rOrb * 0.10],
        [0, L.rOrb * 0.84, L.orbZ + L.rOrb * 0.66],
        [0, L.rOrb * 0.24, L.orbZ + L.rOrb * 0.98]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        prongPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.007 * S],
        18, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
    ), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`proj_orb_cage_prong_${i + 1}`, prongGeo, matMetal);
        prong.rotation.z = ang;
        spinPivot.add(prong);

        const rivet = makeMesh(`proj_orb_cage_rivet_${i + 1}`, rivetGeo, matDarkMetal);
        const rRiv = L.rOrb * 1.06;
        rivet.position.set(-Math.sin(ang) * rRiv, Math.cos(ang) * rRiv, L.orbZ + L.rOrb * 0.08);
        spinPivot.add(rivet);
    }
    prongGeo.dispose();
    rivetGeo.dispose();

    // Stage 2: Sculpted Gilded Collar, Recessed Arcane Vents & Optional Orbiting Astrolabe Rings
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTailFront * 1.08, 0],
        [L.rCollar * 0.92, L.collarLen * 0.22],
        [L.rCollar * 1.12, L.collarLen * 0.58],
        [L.rCollar * 1.04, L.collarLen * 0.86],
        [L.rCollar * 0.78, L.collarLen],
        [0, L.collarLen]
    ], 16), 0.12);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('proj_ferrule_collar', collarGeo, matBody));
    collar.position.set(0, 0, L.collarRearZ);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.028 * S, 0.056 * S, 0.020 * S, 0.005 * S, 0.009 * S, 0.003 * S);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rV = L.rCollar * 0.98;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matMetal);
        vent.position.set(Math.cos(ang) * rV, Math.sin(ang) * rV, L.collarRearZ + L.collarLen * 0.54);
        vent.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        spinPivot.add(vent);

        const gem = makeMesh(`proj_collar_gem_${i + 1}`, gemGeo, matGlow, false);
        gem.position.set(Math.cos(ang) * (rV + 0.006 * S), Math.sin(ang) * (rV + 0.006 * S), L.collarRearZ + L.collarLen * 0.54);
        spinPivot.add(gem);
    }
    ventGeo.dispose();
    gemGeo.dispose();

    mountSurfaceDecal('proj_rune_decal_top', collar, matRuneDecal, [0.048 * S, 0.028 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('proj_rune_decal_bot', collar, matRuneDecal, [0.048 * S, 0.028 * S], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    if (hasOrbitRings) {
        const outerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rOrbitOuter, 0.0085 * S, 8, 24), 0.12);
        const outerRing = markNamedPart(makeMesh('proj_orbit_ring_outer', outerRingGeo, matMetal, false));
        outerRing.rotation.set(Math.PI * 0.18, Math.PI * 0.10, 0);
        outerRing.userData.allowFloat = true;
        corePivot.add(outerRing);
        outerRingGeo.dispose();

        const innerRingGeo = new THREE.TorusGeometry(L.rOrbitInner, 0.0055 * S, 8, 22);
        const innerRing = markNamedPart(makeMesh('proj_orbit_ring_inner', innerRingGeo, matGlow, false));
        innerRing.rotation.set(-Math.PI * 0.22, Math.PI * 0.16, 0);
        innerRing.userData.allowFloat = true;
        corePivot.add(innerRing);
        innerRingGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.12);
        shardGeo.scale(0.72, 0.72, 1.45);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const shard = makeMesh(`proj_orbit_shard_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(Math.cos(a) * L.rOrbitOuter, Math.sin(a) * L.rOrbitOuter, (i % 2 === 0 ? 1 : -1) * 0.024 * S);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // Stage 3: Tapered Arcane Conduit Tail, Helical Leather/Energy Wraps & Fluted Ribs
    const conduitStartZ = L.tailRearZ;
    const conduitEndZ = L.collarRearZ + 0.016 * S;
    const conduitSpan = conduitEndZ - conduitStartZ;
    const conduitGeo = makeLatheProfile([
        [0, conduitStartZ],
        [L.rNozzle * 0.84, conduitStartZ],
        [L.rTailRear, conduitStartZ + conduitSpan * 0.14],
        [L.rTailRear * 1.24, conduitStartZ + conduitSpan * 0.45],
        [L.rTailFront * 0.94, conduitStartZ + conduitSpan * 0.78],
        [L.rTailFront * 1.10, conduitEndZ],
        [0, conduitEndZ]
    ], 16);
    conduitGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_tail_conduit', conduitGeo, matDarkMetal)));
    conduitGeo.dispose();

    const wrapStartZ = conduitStartZ + conduitSpan * 0.28;
    const wrapEndZ = conduitEndZ - 0.025 * S;
    const leatherPts = [];
    const glowPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const z = wrapStartZ + t * (wrapEndZ - wrapStartZ);
        const rBase = L.rTailRear + (L.rTailFront - L.rTailRear) * (0.28 + t * 0.65);
        const ang1 = t * Math.PI * 5;
        const ang2 = ang1 + Math.PI;
        leatherPts.push([Math.cos(ang1) * (rBase + 0.004 * S), Math.sin(ang1) * (rBase + 0.004 * S), z]);
        glowPts.push([Math.cos(ang2) * (rBase + 0.005 * S), Math.sin(ang2) * (rBase + 0.005 * S), z]);
    }
    const leatherWrapGeo = makeTaperedTube(leatherPts, 0.0075 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('proj_spiral_wrap_leather', leatherWrapGeo, matWrap)));
    leatherWrapGeo.dispose();

    const glowWrapGeo = makeTaperedTube(glowPts, 0.0048 * S, 26, 6, { profile: 'round' });
    spinPivot.add(markNamedPart(makeMesh('proj_spiral_conduit_glow', glowWrapGeo, matGlow, false)));
    glowWrapGeo.dispose();

    const bandFracList = [0.22, 0.56, 0.84];
    for (const [bi, bf] of bandFracList.entries()) {
        const bz = conduitStartZ + conduitSpan * bf;
        const br = L.rTailRear + (L.rTailFront - L.rTailRear) * bf;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [br * 0.90, 0], [br * 1.32, 0.004 * S], [br * 1.32, 0.020 * S], [br * 0.90, 0.024 * S]
        ], 14), 0.10);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`proj_tail_band_${bi + 1}`, bandGeo, bi === 1 ? matStone : matMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
        bandGeo.dispose();
    }

    const ribLen = conduitSpan * 0.52;
    const ribGeo = makeRoundedBox(0.007 * S, 0.007 * S, ribLen, 0.002 * S, 1, 2.5);
    const ribMidZ = conduitStartZ + conduitSpan * 0.56;
    const ribR = (L.rTailRear + L.rTailFront) * 0.52;
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`proj_tail_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(a) * ribR, Math.sin(a) * ribR, ribMidZ);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Stage 4: Helically Canted Arcane Stabilizer Vanes & Recessed Thruster Nozzle + Volumetric Plume
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.88, 0],
        [L.vaneLen, 0.032 * S],
        [L.vaneLen * 0.58, 0.078 * S],
        [L.vaneLen * 0.36, 0.056 * S],
        [L.vaneLen * 0.18, 0.072 * S],
        [0.012 * S, 0.024 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);

    const vaneInlayGeo = makeBeveledExtrude([
        [L.vaneLen * 0.24, 0.016 * S],
        [L.vaneLen * 0.68, 0.016 * S],
        [L.vaneLen * 0.52, 0.048 * S]
    ], 0.011 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S });

    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const rMount = L.rTailRear * 0.82;
        const vane = markNamedPart(makeMesh(`proj_stabilizer_vane_${i + 1}`, vaneGeo, matBody));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.07, 0, ang - Math.PI * 0.5);
        vane.position.set(Math.cos(ang) * rMount, Math.sin(ang) * rMount, conduitStartZ + 0.026 * S);
        spinPivot.add(vane);

        const inlay = makeMesh(`proj_vane_crystal_${i + 1}`, vaneInlayGeo, matGlow, false);
        inlay.rotation.order = 'ZYX';
        inlay.rotation.set(0.07, 0, ang - Math.PI * 0.5);
        inlay.position.set(Math.cos(ang) * rMount, Math.sin(ang) * rMount, conduitStartZ + 0.026 * S);
        spinPivot.add(inlay);
    }
    vaneGeo.dispose();
    vaneInlayGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.72, 0],
        [L.rNozzle * 1.16, 0.014 * S],
        [L.rNozzle * 1.04, 0.044 * S],
        [L.rTailRear * 0.92, 0.056 * S],
        [0, 0.056 * S]
    ], 16), 0.12);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzle = markNamedPart(makeMesh('proj_rear_nozzle', nozzleGeo, matMetal));
    nozzle.position.set(0, 0, conduitStartZ - 0.042 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const chamberGeo = makeRecessedPanel(L.rNozzle * 1.38, L.rNozzle * 1.38, 0.028 * S, 0.006 * S, 0.014 * S, 0.003 * S);
    const chamber = markNamedPart(makeMesh('proj_thruster_chamber', chamberGeo, matGlow, false));
    chamber.rotation.y = Math.PI;
    chamber.position.set(0, 0, conduitStartZ - 0.040 * S);
    spinPivot.add(chamber);
    chamberGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.74, 0.022 * S],
        [L.rNozzle * 0.46, 0.088 * S],
        [0, 0.155 * S]
    ], 12);
    plumeGeo.rotateX(-Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('proj_exhaust_plume', plumeGeo, matGlow, matHalo, {
        coreScale: 0.62, gltfSafeOpaqueCore: true
    });
    plumePair.group.position.set(0, 0, conduitStartZ - 0.036 * S);
    spinPivot.add(plumePair.group);
    plumeGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, L.noseZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}