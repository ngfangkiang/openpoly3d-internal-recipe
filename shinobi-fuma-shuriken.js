// Asset: shinobi_fuma_shuriken | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Precision Fuma Shuriken (Swept Beveled Blades, Brass Collar Ferrules, Tsuka-Ito Hub Wraps, Counter-Rotating Chakra Core)

export const meta = {
    id: 'shinobi_fuma_shuriken',
    name: 'Shinobi Fuma Shuriken',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'shuriken', 'ninja', 'shinobi', 'feudal_japan', 'ranger', 'assassin', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinobi_steel', options: ['shinobi_steel', 'crimson_kage', 'imperial_gold', 'cyber_oni'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        bladeCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 1 },
        hasEnergyCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinobi Fuma Star', values: { colorway: 'shinobi_steel', accentColor: '', bladeLength: 0.24, bladeCount: 4, hasEnergyCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shadow Star', values: { colorway: 'crimson_kage', accentColor: '', bladeLength: 0.18, bladeCount: 4, hasEnergyCore: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Six-Blade', values: { colorway: 'imperial_gold', accentColor: '', bladeLength: 0.30, bladeCount: 6, hasEnergyCore: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Oni Chakra', values: { colorway: 'cyber_oni', accentColor: '#00E5FF', bladeLength: 0.26, bladeCount: 4, hasEnergyCore: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Five-Point Crimson', values: { colorway: 'crimson_kage', accentColor: '#FF3B6B', bladeLength: 0.22, bladeCount: 5, hasEnergyCore: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['shinobi_throwing_kunai', 'feudal_katana_blade', 'shadow_smoke_bomb', 'crimson_shinobi_ninja'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinobi_steel', 'crimson_kage', 'imperial_gold', 'cyber_oni'], 'shinobi_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.18, 0.30, 0.24);
    const bladeCount = clampInt(options.bladeCount, 4, 6, 4);
    const hasEnergyCore = options.hasEnergyCore !== undefined ? Boolean(options.hasEnergyCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, bladeCount, hasEnergyCore, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        shinobi_steel: { blade: '#C4D0DC', spine: '#363E48', brass: '#D4A24C', wrap: '#4A2E22', guard: '#2B313A', glow: '#00E5FF' },
        crimson_kage: { blade: '#B5C0CC', spine: '#2C2830', brass: '#C93B4B', wrap: '#3B2328', guard: '#3A3E48', glow: '#FF3B6B' },
        imperial_gold: { blade: '#DCE4EC', spine: '#4B3A2A', brass: '#E6B84C', wrap: '#6E2B32', guard: '#3E4652', glow: '#FF9E2C' },
        cyber_oni: { blade: '#9BA8B8', spine: '#222732', brass: '#3B82F6', wrap: '#2D2538', guard: '#1D222C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinobi_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rHole: 0.046 * S,
        rHub: 0.088 * S,
        hubHalfH: 0.018 * S,
        bladeLen: bladeLength * S,
        bladeThick: 0.012 * S,
        rOuter: (0.088 + bladeLength) * S,
        bladeCount
    });

    const matBlade = makeMat('mat_shuriken_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matSpine = makeMat('mat_shuriken_spine', 'primary_surface', { color: pal.spine, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_shuriken_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matWrap = makeMat('mat_shuriken_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform' });
    const matGuard = makeMat('mat_shuriken_guard', 'secondary_trim', { color: pal.guard, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_shuriken_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinobi_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shuriken_blade) matByName.mat_shuriken_blade.color.set(p.blade);
        if (matByName.mat_shuriken_spine) matByName.mat_shuriken_spine.color.set(p.spine);
        if (matByName.mat_shuriken_brass) matByName.mat_shuriken_brass.color.set(p.brass);
        if (matByName.mat_shuriken_wrap) matByName.mat_shuriken_wrap.color.set(p.wrap);
        if (matByName.mat_shuriken_guard) matByName.mat_shuriken_guard.color.set(p.guard);
        if (matByName.mat_shuriken_core) {
            matByName.mat_shuriken_core.color.set(g);
            setDayEmissive(matByName.mat_shuriken_core, g, 0.38);
            setNightEmissive(matByName.mat_shuriken_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHole, -L.hubHalfH * 0.72],
        [L.rHole + 0.006 * S, -L.hubHalfH],
        [L.rHub - 0.008 * S, -L.hubHalfH],
        [L.rHub, -L.hubHalfH * 0.62],
        [L.rHub, L.hubHalfH * 0.62],
        [L.rHub - 0.008 * S, L.hubHalfH],
        [L.rHole + 0.006 * S, L.hubHalfH],
        [L.rHole, L.hubHalfH * 0.72],
        [L.rHole, -L.hubHalfH * 0.72]
    ], 24), 0.14);
    spinPivot.add(markNamedPart(makeMesh('shuriken_hub_ring', hubGeo, matSpine)));
    hubGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHole + 0.007 * S, 0],
        [L.rHub - 0.015 * S, 0],
        [L.rHub - 0.018 * S, 0.007 * S],
        [L.rHole + 0.010 * S, 0.007 * S],
        [L.rHole + 0.007 * S, 0]
    ], 24), 0.12);
    const collarTop = markNamedPart(makeMesh('shuriken_hub_collar_top', collarRingGeo, matBrass));
    collarTop.position.set(0, L.hubHalfH - 0.001 * S, 0);
    spinPivot.add(collarTop);
    const collarBot = markNamedPart(makeMesh('shuriken_hub_collar_bot', collarRingGeo, matBrass));
    collarBot.rotation.x = Math.PI;
    collarBot.position.set(0, -L.hubHalfH + 0.001 * S, 0);
    spinPivot.add(collarBot);
    collarRingGeo.dispose();

    const bladePts = [
        [-0.026 * S, -0.020 * S],
        [0.030 * S, -0.020 * S],
        [0.048 * S, L.bladeLen * 0.24],
        [0.042 * S, L.bladeLen * 0.56],
        [0.018 * S, L.bladeLen * 0.84],
        [0.0, L.bladeLen],
        [-0.024 * S, L.bladeLen * 0.70],
        [-0.013 * S, L.bladeLen * 0.42],
        [-0.034 * S, L.bladeLen * 0.18]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.004 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.18);

    const collarGeo = makeRoundedBox(0.066 * S, 0.032 * S, 0.046 * S, 0.007 * S, 2, 2.3);
    const spineGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen * 0.72, 0.017 * S, 0.023 * S, 0.022 * S, 0.36), 0.14);
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, -0.012 * S], [0.024 * S, -0.016 * S],
        [0.038 * S, 0.020 * S], [0.012 * S, 0.048 * S], [-0.010 * S, 0.026 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.14);
    const ventGeo = makeRecessedPanel(0.018 * S, 0.012 * S, 0.042 * S, 0.003 * S, 0.005 * S, 0.002 * S, { face: '+y' });
    const rivetGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.0045 * S, 0.007 * S], [0, 0.0075 * S]], 8);
    const runeGeo = makeRoundedBox(0.007 * S, 0.025 * S, L.bladeLen * 0.38, 0.002 * S, 1, 2.4);

    const matClanCrest = makeCanvasDecal('mat_shuriken_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#222732';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });

    const rMidHub = (L.rHole + L.rHub) * 0.5;
    const rTubeHalf = (L.rHub - L.rHole) * 0.5 + 0.003 * S;
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const unit = makeGroup(`shuriken_blade_unit_${i + 1}`);
        unit.rotation.y = ang;
        spinPivot.add(unit);

        const blade = markNamedPart(makeMesh(`shuriken_blade_main_${i + 1}`, bladeGeo, matBlade));
        blade.rotation.x = Math.PI * 0.5;
        blade.position.set(0, 0, L.rHub - 0.008 * S);
        unit.add(blade);

        const bCollar = markNamedPart(makeMesh(`shuriken_blade_collar_${i + 1}`, collarGeo, matBrass));
        bCollar.position.set(0, 0, L.rHub + 0.004 * S);
        unit.add(bCollar);

        const spine = makeMesh(`shuriken_blade_spine_${i + 1}`, spineGeo, matSpine);
        spine.rotation.x = Math.PI * 0.5;
        spine.position.set(0.002 * S, 0, L.rHub + 0.016 * S);
        unit.add(spine);

        const guard = makeMesh(`shuriken_blade_guard_${i + 1}`, guardGeo, matGuard);
        guard.rotation.set(Math.PI * 0.5, 0, Math.PI);
        guard.position.set(-0.022 * S, 0, L.rHub + 0.024 * S);
        unit.add(guard);

        const vent = makeMesh(`shuriken_blade_vent_${i + 1}`, ventGeo, matSpine);
        vent.position.set(0.018 * S, 0.007 * S, L.rHub + L.bladeLen * 0.34);
        unit.add(vent);

        const rivetTop = makeMesh(`shuriken_rivet_top_${i + 1}`, rivetGeo, matBrass);
        rivetTop.position.set(0, 0.015 * S, L.rHub + 0.010 * S);
        unit.add(rivetTop);

        const rivetBot = makeMesh(`shuriken_rivet_bot_${i + 1}`, rivetGeo, matBrass);
        rivetBot.rotation.x = Math.PI;
        rivetBot.position.set(0, -0.015 * S, L.rHub + 0.010 * S);
        unit.add(rivetBot);

        if (i === 0 || i === 2) {
            mountSurfaceDecal(`shuriken_clan_crest_${i + 1}`, bCollar, matClanCrest, [0.028 * S, 0.028 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.008 * S], parent: unit
            });
        }

        if (hasEnergyCore) {
            const rune = makeMesh(`shuriken_blade_rune_${i + 1}`, runeGeo, matGlow, false);
            rune.position.set(0.003 * S, 0, L.rHub + L.bladeLen * 0.38);
            unit.add(rune);
        }

        const midAng = ((i + 0.5) / L.bladeCount) * Math.PI * 2;
        const wrapPts = [];
        for (let k = 0; k <= 18; k++) {
            const t = k / 18;
            const phi = midAng + (t - 0.5) * 0.32;
            const theta = t * Math.PI * 6;
            const rRad = rMidHub + Math.cos(theta) * rTubeHalf;
            const yRad = Math.sin(theta) * (L.hubHalfH + 0.003 * S);
            wrapPts.push([Math.sin(phi) * rRad, yRad, Math.cos(phi) * rRad]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.0055 * S, 18, 6, { profile: 'strap' });
        spinPivot.add(makeMesh(`shuriken_hub_wrap_${i + 1}`, wrapGeo, matWrap));
        wrapGeo.dispose();
    }

    bladeGeo.dispose();
    collarGeo.dispose();
    spineGeo.dispose();
    guardGeo.dispose();
    ventGeo.dispose();
    rivetGeo.dispose();
    runeGeo.dispose();

    if (hasEnergyCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreRingGeo = new THREE.TorusGeometry(L.rHole * 0.64, 0.0055 * S, 8, 20);
        coreRingGeo.rotateX(Math.PI * 0.5);
        const coreRing = makeMesh('shuriken_core_ring', coreRingGeo, matGlow, false);
        coreRing.userData.allowFloat = true;
        corePivot.add(coreRing);
        coreRingGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        const gem = makeMesh('shuriken_core_gem', gemGeo, matGlow, false);
        gem.userData.allowFloat = true;
        corePivot.add(gem);
        gemGeo.dispose();

        const spokeGeo = makeRoundedBox(0.005 * S, 0.005 * S, L.rHole * 0.62, 0.0015 * S, 1, 2.2);
        for (let s = 0; s < 3; s++) {
            const sa = (s / 3) * Math.PI * 2;
            const spoke = makeMesh(`shuriken_core_spoke_${s + 1}`, spokeGeo, matBrass, false);
            spoke.userData.allowFloat = true;
            spoke.rotation.y = sa;
            spoke.position.set(Math.sin(sa) * L.rHole * 0.30, 0, Math.cos(sa) * L.rHole * 0.30);
            corePivot.add(spoke);
        }
        spokeGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.rOuter], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.rOuter], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shuriken_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}