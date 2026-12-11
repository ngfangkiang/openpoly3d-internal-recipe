// Asset: plague_doctor_cane | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'plague_doctor_cane',
    name: 'Plague Doctor Cane',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'cane', 'plague_doctor', 'apothecary', 'gothic', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.20, step: 0.06 },
        hasHerbTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Brass Cane', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.86, headScale: 1.0, hasHerbTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Surgeon Baton', values: { rarity: 'rare', accentColor: '', shaftLength: 0.66, headScale: 0.84, hasHerbTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Plague Staff', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.06, headScale: 1.20, hasHerbTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Miasma Night Censer', values: { rarity: 'epic', accentColor: '#39FF88', shaftLength: 0.90, headScale: 1.06, hasHerbTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Inquisitor Raven Scepter', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.78, headScale: 1.14, hasHerbTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plague_doctor_mask', 'apothecary_elixir_vial', 'victorian_lantern_staff', 'gothic_alchemy_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.66, 1.06, 0.86);
    const headScale = clamp(options.headScale, 0.84, 1.20, 1.0);
    const hasHerbTassel = options.hasHerbTassel !== undefined ? Boolean(options.hasHerbTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headScale, hasHerbTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#4E3828', brass: '#A9B4C2', iron: '#343B44', leather: '#3B281C', cloth: '#2D6A56', glow: '#4DE8B0' },
        epic: { wood: '#35262E', brass: '#B68952', iron: '#2A2833', leather: '#44262E', cloth: '#7A2842', glow: '#39FF88' },
        legendary: { wood: '#3D271B', brass: '#D4A24C', iron: '#323842', leather: '#5A3A22', cloth: '#9E2B3B', glow: '#52F29A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * headScale;
    const gripLen = 0.25 * S;
    const gripTopY = gripLen * 0.5;
    const gripBotY = -gripLen * 0.5;
    const shaftLen = shaftLength * S;
    const shaftBotY = gripBotY - shaftLen;
    const collarTopY = gripTopY + 0.068 * H;
    const lanternH = 0.165 * H;
    const lanternBaseY = collarTopY;
    const lanternCapY = lanternBaseY + lanternH;
    const headBaseY = lanternCapY + 0.028 * H;
    const headCenterY = headBaseY + 0.064 * H;
    const hatBaseY = headCenterY + 0.052 * H;

    const L = strictLayout({
        S, H, gripLen, gripTopY, gripBotY, shaftLen, shaftBotY,
        rGrip: 0.026 * S,
        rShaftTop: 0.023 * S,
        rShaftBot: 0.015 * S,
        rCollar: 0.048 * H,
        collarTopY,
        lanternBaseY,
        lanternCapY,
        lanternH,
        rCage: 0.064 * H,
        rGlass: 0.042 * H,
        headBaseY,
        headCenterY,
        rHead: 0.064 * H,
        hatBaseY,
        rBrim: 0.096 * H,
        tipFxY: hatBaseY + 0.088 * H
    });

    const matWood = makeMat('mat_cane_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_cane_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_cane_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_cane_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_cane_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_cane_glass', 'glass_clear', {
        color: '#C8EEF5', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matElixir = makeMat('mat_cane_elixir', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLens = makeMat('mat_cane_lens', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cane_wood) matByName.mat_cane_wood.color.set(p.wood);
        if (matByName.mat_cane_brass) matByName.mat_cane_brass.color.set(p.brass);
        if (matByName.mat_cane_iron) matByName.mat_cane_iron.color.set(p.iron);
        if (matByName.mat_cane_leather) matByName.mat_cane_leather.color.set(p.leather);
        if (matByName.mat_cane_cloth) matByName.mat_cane_cloth.color.set(p.cloth);
        if (matByName.mat_cane_elixir) {
            matByName.mat_cane_elixir.color.set(g);
            setDayEmissive(matByName.mat_cane_elixir, g, 0.40);
            setNightEmissive(matByName.mat_cane_elixir, g, 1.55);
        }
        if (matByName.mat_cane_lens) {
            matByName.mat_cane_lens.color.set(g);
            setDayEmissive(matByName.mat_cane_lens, g, 0.18);
            setNightEmissive(matByName.mat_cane_lens, g, 1.15);
        }
    });

    // 1. Ergonomic Grip centered strictly at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, L.gripBotY - 0.012 * S],
        [L.rGrip * 0.94, L.gripBotY - 0.012 * S],
        [L.rGrip * 0.92, L.gripBotY + 0.03 * S],
        [L.rGrip * 1.04, 0],
        [L.rGrip * 0.95, L.gripTopY - 0.03 * S],
        [L.rGrip * 0.98, L.gripTopY + 0.012 * S],
        [0, L.gripTopY + 0.012 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('cane_grip_core', gripCoreGeo, matLeather)));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => {
        const u = Math.abs(y) / (L.gripLen * 0.5);
        return L.rGrip * (1.03 - 0.08 * u * u);
    }, L.gripBotY + 0.016 * S, L.gripTopY - 0.016 * S, {
        turns: 5.5, samples: 64, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('cane_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    const collarBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY - 0.022 * S],
        [L.rShaftTop * 1.18, L.gripBotY - 0.022 * S],
        [L.rGrip * 1.24, L.gripBotY - 0.004 * S],
        [L.rGrip * 1.18, L.gripBotY + 0.018 * S],
        [0, L.gripBotY + 0.018 * S]
    ], 14), 0.12);
    animGroup.add(makeMesh('cane_grip_collar_bot', collarBotGeo, matBrass));
    collarBotGeo.dispose();

    // 2. Tapered Ebony Walking Shaft & Shod Brass Ferrule (-Y)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY + 0.06 * S],
        [L.rShaftBot * 1.06, L.shaftBotY + 0.06 * S],
        [L.rShaftBot * 1.22, L.gripBotY - L.shaftLen * 0.52],
        [L.rShaftTop, L.gripBotY + 0.005 * S],
        [0, L.gripBotY + 0.005 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('cane_shaft_main', shaftGeo, matWood)));
    shaftGeo.dispose();

    const midBandY = L.gripBotY - L.shaftLen * 0.48;
    const rMid = (L.rShaftTop + L.rShaftBot) * 0.52;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midBandY - 0.028 * S],
        [rMid * 1.18, midBandY - 0.024 * S],
        [rMid * 1.32, midBandY],
        [rMid * 1.18, midBandY + 0.024 * S],
        [0, midBandY + 0.028 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('cane_shaft_band', midBandGeo, matBrass));
    midBandGeo.dispose();

    const ferruleShoeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.012 * S],
        [L.rShaftBot * 0.72, L.shaftBotY - 0.006 * S],
        [L.rShaftBot * 1.16, L.shaftBotY + 0.032 * S],
        [L.rShaftBot * 1.26, L.shaftBotY + 0.088 * S],
        [L.rShaftBot * 1.08, L.shaftBotY + 0.098 * S],
        [0, L.shaftBotY + 0.098 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('cane_ferrule_shoe', ferruleShoeGeo, matBrass)));
    ferruleShoeGeo.dispose();

    const ferruleTipGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.034 * S],
        [L.rShaftBot * 0.42, L.shaftBotY - 0.026 * S],
        [L.rShaftBot * 0.80, L.shaftBotY - 0.002 * S],
        [0, L.shaftBotY + 0.006 * S]
    ], 10);
    animGroup.add(makeMesh('cane_ferrule_tip', ferruleTipGeo, matIron));
    ferruleTipGeo.dispose();

    // 3. Flared Apothecary Collar & Alchemy Seal Decal
    const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripTopY - 0.014 * S],
        [L.rGrip * 1.16, L.gripTopY - 0.010 * S],
        [L.rGrip * 1.34, L.gripTopY + 0.012 * H],
        [L.rCollar * 0.88, L.gripTopY + 0.036 * H],
        [L.rCollar * 1.16, L.collarTopY - 0.012 * H],
        [L.rCollar * 1.04, L.collarTopY + 0.006 * H],
        [0, L.collarTopY + 0.006 * H]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('cane_grip_collar_top', collarTopGeo, matBrass)));
    collarTopGeo.dispose();

    const rMedallion = 0.022 * H;
    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(rMedallion * 2.1, rMedallion * 2.1, 0.016 * H, 0.006 * H, 2, 2.5));
    const medallionMesh = makeMesh('cane_collar_medallion', medallionGeo, matIron);
    medallionMesh.position.set(0, L.gripTopY + 0.032 * H, L.rCollar * 0.86);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const alchemyDecalMat = makeCanvasDecal('mat_cane_alchemy_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#242933';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.20);
        ctx2d.lineTo(cx, h * 0.80);
        ctx2d.moveTo(w * 0.26, h * 0.40);
        ctx2d.lineTo(w * 0.74, h * 0.40);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.24);
        ctx2d.lineTo(cx + w * 0.14, cy);
        ctx2d.lineTo(cx, h * 0.72);
        ctx2d.lineTo(cx - w * 0.14, cy);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('cane_alchemy_decal', medallionMesh, alchemyDecalMat, [rMedallion * 1.75, rMedallion * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0042 * H, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.0075 * H, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`cane_collar_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * L.rCollar * 1.08, L.collarTopY - 0.012 * H, Math.sin(ang) * L.rCollar * 1.08);
        animGroup.add(riv);
    }

    // 4. Alchemical Censer Lantern Cage + Spinning Core & Astrolabe Ring
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lanternBaseY - 0.008 * H],
        [L.rCollar * 0.96, L.lanternBaseY - 0.004 * H],
        [L.rCage * 1.08, L.lanternBaseY + 0.012 * H],
        [L.rCage * 0.92, L.lanternBaseY + 0.026 * H],
        [0, L.lanternBaseY + 0.026 * H]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('cane_lantern_base', lanternBaseGeo, matIron)));
    lanternBaseGeo.dispose();

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lanternCapY - 0.016 * H],
        [L.rCage * 0.96, L.lanternCapY - 0.016 * H],
        [L.rCage * 1.12, L.lanternCapY],
        [L.rCage * 0.84, L.lanternCapY + 0.020 * H],
        [L.rCollar * 0.86, L.lanternCapY + 0.032 * H],
        [0, L.lanternCapY + 0.032 * H]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('cane_lantern_cap', lanternCapGeo, matBrass)));
    lanternCapGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, L.lanternBaseY + 0.016 * H],
        [L.rGlass * 0.78, L.lanternBaseY + 0.022 * H],
        [L.rGlass * 1.04, L.lanternBaseY + L.lanternH * 0.5],
        [L.rGlass * 0.82, L.lanternCapY - 0.014 * H],
        [0, L.lanternCapY - 0.008 * H]
    ], 16);
    animGroup.add(makeMesh('cane_lantern_glass', glassGeo, matGlass, false));
    glassGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribGeo = makeTaperedTube([
            [c * L.rCage * 0.90, L.lanternBaseY + 0.008 * H, s * L.rCage * 0.90],
            [c * L.rCage * 1.16, L.lanternBaseY + L.lanternH * 0.34, s * L.rCage * 1.16],
            [c * L.rCage * 1.14, L.lanternBaseY + L.lanternH * 0.68, s * L.rCage * 1.14],
            [c * L.rCage * 0.90, L.lanternCapY - 0.004 * H, s * L.rCage * 0.90]
        ], [0.009 * H, 0.011 * H, 0.010 * H, 0.009 * H], 12, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`cane_cage_rib_${i}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    const lanternMidY = L.lanternBaseY + L.lanternH * 0.5;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lanternMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * H, bobHz: 1.2 }
    }));
    const elixirGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * H, 0)));
    corePivot.add(makeMesh('cane_core_elixir', elixirGeo, matElixir, false));
    elixirGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(0.033 * H, 0.0045 * H, 6, 14);
    const coreBand = makeMesh('cane_core_band', coreBandGeo, matBrass, false);
    coreBand.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.lanternBaseY + 0.012 * H, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const astroRingGeo = new THREE.TorusGeometry(L.rCage * 1.02, 0.0065 * H, 8, 20);
    const astroRing = makeMesh('cane_astrolabe_ring', astroRingGeo, matBrass);
    astroRing.rotation.x = Math.PI * 0.5;
    ringPivot.add(astroRing);
    astroRingGeo.dispose();

    // 5. Sculpted Plague Doctor Raven-Beak Finial & Wide-Brim Hat (+Y, facing +Z)
    const neckGeo = makeLatheProfile([
        [0, L.lanternCapY + 0.014 * H],
        [L.rCollar * 0.72, L.lanternCapY + 0.018 * H],
        [L.rHead * 0.62, L.headBaseY + 0.022 * H],
        [0, L.headBaseY + 0.026 * H]
    ], 14);
    animGroup.add(makeMesh('cane_raven_neck', neckGeo, matIron));
    neckGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHead * 1.82, L.rHead * 1.72, L.rHead * 1.96, 0.024 * H, 3, 2.45));
    const headMesh = markNamedPart(makeMesh('cane_raven_head', headGeo, matIron));
    headMesh.position.set(0, L.headCenterY, -0.008 * H);
    animGroup.add(headMesh);
    headGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * H, -0.056 * H], [-0.044 * H, -0.068 * H], [0.026 * H, -0.048 * H],
        [0.036 * H, 0.036 * H], [-0.018 * H, 0.068 * H], [-0.078 * H, 0.044 * H], [-0.104 * H, -0.012 * H]
    ], L.rHead * 2.02, 0.012 * H, { axis: 'x', cornerRadius: 0.014 * H, bevelSegments: 2 }), 0.12);
    const hoodMesh = makeMesh('cane_raven_hood', hoodGeo, matLeather);
    hoodMesh.position.set(0, L.headCenterY - 0.004 * H, -0.012 * H);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const upperBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.020 * H, 0.028 * H], [0.092 * H, 0.024 * H], [0.168 * H, -0.004 * H],
        [0.218 * H, -0.048 * H], [0.194 * H, -0.058 * H], [0.126 * H, -0.030 * H],
        [0.024 * H, -0.022 * H]
    ], 0.054 * H, 0.010 * H, { axis: 'x', cornerRadius: 0.009 * H, bevelSegments: 2 }), 0.16);
    const upperBeak = markNamedPart(makeMesh('cane_beak_upper', upperBeakGeo, matBrass));
    upperBeak.position.set(0, L.headCenterY - 0.006 * H, 0.004 * H);
    animGroup.add(upperBeak);
    upperBeakGeo.dispose();

    const lowerBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * H, -0.018 * H], [0.118 * H, -0.026 * H], [0.166 * H, -0.046 * H],
        [0.148 * H, -0.056 * H], [0.074 * H, -0.048 * H], [0.020 * H, -0.042 * H]
    ], 0.038 * H, 0.007 * H, { axis: 'x', cornerRadius: 0.007 * H, bevelSegments: 2 }), 0.12);
    const lowerBeak = makeMesh('cane_beak_lower', lowerBeakGeo, matIron);
    lowerBeak.position.set(0, L.headCenterY - 0.006 * H, 0.004 * H);
    animGroup.add(lowerBeak);
    lowerBeakGeo.dispose();

    const beakStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * H, 0.054 * H, 0.024 * H, 0.007 * H, 2, 2.5));
    const beakStrap = makeMesh('cane_beak_strap', beakStrapGeo, matIron);
    beakStrap.position.set(0, L.headCenterY - 0.008 * H, 0.088 * H);
    beakStrap.rotation.x = 0.16;
    animGroup.add(beakStrap);
    beakStrapGeo.dispose();

    const rGoggle = 0.024 * H;
    const goggleRimGeo = new THREE.TorusGeometry(rGoggle, 0.0075 * H, 8, 16);
    const goggleLensGeo = new THREE.SphereGeometry(rGoggle * 0.92, 12, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gx = sx * 0.042 * H;
        const gy = L.headCenterY + 0.014 * H;
        const gz = 0.042 * H;
        const rim = makeMesh(`cane_goggle_rim_${tag}`, goggleRimGeo, matBrass);
        rim.position.set(gx, gy, gz);
        rim.rotation.y = sx * 0.56;
        animGroup.add(rim);

        const lens = makeMesh(`cane_goggle_lens_${tag}`, goggleLensGeo, matLens, false);
        lens.position.set(gx, gy, gz);
        lens.rotation.y = sx * 0.56;
        lens.scale.set(1, 1, 0.42);
        animGroup.add(lens);

        for (let bi = 0; bi < 2; bi++) {
            const bRiv = makeMesh(`cane_beak_rivet_${tag}_${bi}`, rivetGeo, matIron);
            bRiv.position.set(sx * 0.029 * H, L.headCenterY - (0.008 + bi * 0.016) * H, (0.062 + bi * 0.058) * H);
            animGroup.add(bRiv);
        }
    }
    goggleRimGeo.dispose();
    goggleLensGeo.dispose();
    rivetGeo.dispose();

    // Mini Plague Doctor Wide-Brim Hat crowning the Raven Head
    const hatBrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hatBaseY - 0.008 * H],
        [L.rBrim * 0.65, L.hatBaseY - 0.006 * H],
        [L.rBrim, L.hatBaseY + 0.006 * H],
        [L.rBrim * 0.98, L.hatBaseY + 0.016 * H],
        [L.rBrim * 0.56, L.hatBaseY + 0.012 * H],
        [0, L.hatBaseY + 0.014 * H]
    ], 18), 0.12);
    const hatBrim = markNamedPart(makeMesh('cane_hat_brim', hatBrimGeo, matLeather));
    hatBrim.position.set(0, 0, -0.006 * H);
    hatBrim.rotation.x = -0.06;
    animGroup.add(hatBrim);
    hatBrimGeo.dispose();

    const hatCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hatBaseY + 0.004 * H],
        [L.rHead * 0.92, L.hatBaseY + 0.006 * H],
        [L.rHead * 0.84, L.hatBaseY + 0.056 * H],
        [L.rHead * 0.72, L.hatBaseY + 0.072 * H],
        [0, L.hatBaseY + 0.076 * H]
    ], 16), 0.12);
    const hatCrown = makeMesh('cane_hat_crown', hatCrownGeo, matLeather);
    hatCrown.position.set(0, 0, -0.006 * H);
    hatCrown.rotation.x = -0.06;
    animGroup.add(hatCrown);
    hatCrownGeo.dispose();

    const hatBandGeo = makeLatheProfile([
        [0, L.hatBaseY + 0.012 * H],
        [L.rHead * 0.96, L.hatBaseY + 0.014 * H],
        [L.rHead * 0.94, L.hatBaseY + 0.032 * H],
        [0, L.hatBaseY + 0.032 * H]
    ], 16);
    const hatBand = makeMesh('cane_hat_band', hatBandGeo, matCloth);
    hatBand.position.set(0, 0, -0.006 * H);
    hatBand.rotation.x = -0.06;
    animGroup.add(hatBand);
    hatBandGeo.dispose();

    const hatBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * H, 0.024 * H, 0.012 * H, 0.004 * H, 2, 2.5));
    const hatBuckle = makeMesh('cane_hat_buckle', hatBuckleGeo, matBrass);
    hatBuckle.position.set(0, L.hatBaseY + 0.022 * H, L.rHead * 0.88);
    animGroup.add(hatBuckle);
    hatBuckleGeo.dispose();

    // 6. Optional Skinned Apothecary Ribbon Tassel & Asymmetric Herb Vial Charm
    if (hasHerbTassel) {
        const ringGeo = new THREE.TorusGeometry(0.015 * H, 0.0045 * H, 6, 12);
        const tasselRing = makeMesh('cane_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(L.rCollar * 0.96, L.collarTopY - 0.018 * H, 0.016 * H);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.rCollar * 0.98, L.collarTopY - 0.026 * H, 0.016 * H], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('cane_herb_tassel', [
            [0, 0, 0], [0.012 * H, -0.065 * H, 0.006 * H], [0.018 * H, -0.140 * H, -0.008 * H]
        ], [0.012 * H, 0.018 * H, 0.007 * H], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const charmRing = makeMesh('cane_charm_ring', ringGeo, matBrass);
        charmRing.position.set(-L.rCollar * 0.96, L.collarTopY - 0.018 * H, 0.014 * H);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        ringGeo.dispose();

        const vialCapGeo = makeLatheProfile([
            [0, 0], [0.009 * H, 0], [0.012 * H, -0.014 * H], [0, -0.016 * H]
        ], 10);
        const vialCap = makeMesh('cane_pomander_cap', vialCapGeo, matBrass);
        vialCap.position.set(-L.rCollar * 1.00, L.collarTopY - 0.024 * H, 0.014 * H);
        animGroup.add(vialCap);
        vialCapGeo.dispose();

        const vialGeo = makeLatheProfile([
            [0, -0.056 * H], [0.014 * H, -0.052 * H], [0.020 * H, -0.036 * H], [0.010 * H, -0.014 * H], [0, -0.012 * H]
        ], 12);
        const vialMesh = makeMesh('cane_pomander_vial', vialGeo, matGlass, false);
        vialMesh.position.set(-L.rCollar * 1.00, L.collarTopY - 0.024 * H, 0.014 * H);
        animGroup.add(vialMesh);
        vialGeo.dispose();

        const dropGeo = makeLatheProfile([
            [0, -0.050 * H], [0.011 * H, -0.046 * H], [0.015 * H, -0.034 * H], [0, -0.026 * H]
        ], 10);
        const dropMesh = makeMesh('cane_pomander_elixir', dropGeo, matElixir, false);
        dropMesh.position.set(-L.rCollar * 1.00, L.collarTopY - 0.024 * H, 0.014 * H);
        animGroup.add(dropMesh);
        dropGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.26 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cane_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}