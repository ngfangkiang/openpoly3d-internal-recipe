// Asset: hero_gale_boomerang | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi throwing boomerang with carved hardwood airfoil, brass elbow core, painted inlays & optional gale blades/tassel.

export const meta = {
    id: 'hero_gale_boomerang',
    name: 'Hero Gale Boomerang',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_returning', 'energy_core'],
    sceneTags: ['weapon', 'boomerang', 'ranger', 'adventure', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.82, step: 0.04 },
        bendAngleDeg: { type: 'number', group: 'proportion', default: 108, min: 92, max: 128, step: 4 },
        trimStyle: { type: 'select', group: 'structure', default: 'bladed_gale', options: ['classic_wood', 'bladed_gale', 'ceremonial_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gale Hunter Boomerang', values: { rarity: 'legendary', accentColor: '', wingSpan: 0.68, bendAngleDeg: 108, trimStyle: 'bladed_gale', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outback Hardwood', values: { rarity: 'rare', accentColor: '', wingSpan: 0.54, bendAngleDeg: 124, trimStyle: 'classic_wood', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tempest Great-Wing', values: { rarity: 'legendary', accentColor: '', wingSpan: 0.82, bendAngleDeg: 96, trimStyle: 'bladed_gale', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Nightwing', values: { rarity: 'epic', accentColor: '#00E5FF', wingSpan: 0.72, bendAngleDeg: 104, trimStyle: 'bladed_gale', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Sun-Arc', values: { rarity: 'epic', accentColor: '#FF9E2C', wingSpan: 0.64, bendAngleDeg: 92, trimStyle: 'ceremonial_tassel', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'ranger_hunting_bow', 'aegis_kite_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.54, 0.82, 0.68);
    const bendAngleDeg = clamp(options.bendAngleDeg, 92, 128, 108);
    const trimStyle = pick(options.trimStyle, ['classic_wood', 'bladed_gale', 'ceremonial_tassel'], 'bladed_gale');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wingSpan, bendAngleDeg, trimStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#9AA6B4', blade: '#C4D0DC', iron: '#3A414A', grip: '#4A3222', tassel: '#2F6FD6', paint: '#FFF6E5', glow: '#2F81F7' },
        epic: { wood: '#7A4C38', woodDark: '#4E2E24', brass: '#8B70A8', blade: '#BCC8DC', iron: '#2A2D3A', grip: '#3A2838', tassel: '#A371F7', paint: '#F4ECFF', glow: '#A371F7' },
        legendary: { wood: '#A46838', woodDark: '#6E4120', brass: '#D4A24C', blade: '#DCE4EC', iron: '#343A44', grip: '#5A3A22', tassel: '#C93B4B', paint: '#FFF6E5', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bendRad = (bendAngleDeg * Math.PI) / 180;
    const dirU = Math.sin(bendRad);
    const dirV = -Math.cos(bendRad);
    const upperPitchX = Math.atan2(dirU, dirV);

    const lowerLen = wingSpan * 0.42 * S;
    const upperLen = wingSpan * 0.58 * S;
    const tipU = dirU * upperLen;
    const tipV = lowerLen + dirV * upperLen;

    const L = strictLayout({
        S,
        wingSpan: wingSpan * S,
        lowerLen,
        upperLen,
        dirU,
        dirV,
        upperPitchX,
        tipU,
        tipV,
        vBot: -0.145 * S,
        bodyThickX: 0.042 * S,
        wingHalfW: 0.046 * S,
        elbowHalfW: 0.064 * S,
        gripLen: 0.165 * S,
        rGrip: 0.028 * S,
        rGem: 0.032 * S,
        rRing: 0.044 * S,
        hasBlades: trimStyle === 'bladed_gale' ? 1 : 0,
        hasTassel: trimStyle !== 'classic_wood' ? 1 : 0,
        isCeremonial: trimStyle === 'ceremonial_tassel' ? 1 : 0
    });

    const matWood = makeMat('mat_bmg_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_bmg_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.04, microKind: 'wood'
    });
    const matBrass = makeMat('mat_bmg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBlade = makeMat('mat_bmg_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_bmg_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_bmg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.75, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_bmg_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bmg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bmg_wood) matByName.mat_bmg_wood.color.set(p.wood);
        if (matByName.mat_bmg_wood_dark) matByName.mat_bmg_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bmg_brass) matByName.mat_bmg_brass.color.set(p.brass);
        if (matByName.mat_bmg_blade) matByName.mat_bmg_blade.color.set(p.blade);
        if (matByName.mat_bmg_tassel) matByName.mat_bmg_tassel.color.set(p.tassel);
        if (matByName.mat_bmg_gem) {
            matByName.mat_bmg_gem.color.set(g);
            setDayEmissive(matByName.mat_bmg_gem, g, 0.38);
            setNightEmissive(matByName.mat_bmg_gem, g, 1.55);
        }
    });

    // ---- 1. Primary Carved Hardwood Boomerang Airfoil (2D (u=Z, v=Y), axis: 'x') ----
    const nOutU = -L.dirV;
    const nOutV = L.dirU;
    const nInU = L.dirV;
    const nInV = -L.dirU;

    const uMid = L.dirU * L.upperLen * 0.52;
    const vMid = L.lowerLen + L.dirV * L.upperLen * 0.52;
    const uNearTip = L.dirU * L.upperLen * 0.86;
    const vNearTip = L.lowerLen + L.dirV * L.upperLen * 0.86;

    const elbowOuterU = -L.elbowHalfW * 1.15;
    const elbowOuterV = L.lowerLen + L.elbowHalfW * 0.95;
    const elbowInnerU = L.elbowHalfW * 0.92;
    const elbowInnerV = L.lowerLen - L.elbowHalfW * 0.72;

    const bodyPts = [
        [-L.wingHalfW * 0.68, L.vBot],
        [-L.wingHalfW * 0.88, -0.05 * S],
        [-L.wingHalfW * 0.95, L.lowerLen * 0.45],
        [elbowOuterU, elbowOuterV],
        [uMid + nOutU * L.wingHalfW * 1.12, vMid + nOutV * L.wingHalfW * 1.12],
        [uNearTip + nOutU * L.wingHalfW * 0.92, vNearTip + nOutV * L.wingHalfW * 0.92],
        [L.tipU + L.dirU * 0.018 * S, L.tipV + L.dirV * 0.018 * S],
        [uNearTip + nInU * L.wingHalfW * 0.74, vNearTip + nInV * L.wingHalfW * 0.74],
        [uMid + nInU * L.wingHalfW * 0.86, vMid + nInV * L.wingHalfW * 0.86],
        [elbowInnerU, elbowInnerV],
        [L.wingHalfW * 0.82, L.lowerLen * 0.42],
        [L.wingHalfW * 0.76, -0.05 * S],
        [L.wingHalfW * 0.62, L.vBot]
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.12);
    const bodyMesh = markNamedPart(makeMesh('boomerang_body', bodyGeo, matWood));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Inner dark wood core rib stepped proud on both ±X faces
    const spinePts = [
        [-L.wingHalfW * 0.28, L.lowerLen * 0.42],
        [-L.elbowHalfW * 0.35, L.lowerLen + L.elbowHalfW * 0.28],
        [uMid + nOutU * L.wingHalfW * 0.25, vMid + nOutV * L.wingHalfW * 0.25],
        [uMid + nInU * L.wingHalfW * 0.18, vMid + nInV * L.wingHalfW * 0.18],
        [L.elbowHalfW * 0.22, L.lowerLen - L.elbowHalfW * 0.18],
        [L.wingHalfW * 0.22, L.lowerLen * 0.42]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bodyThickX + 0.012 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.10);
    const spineMesh = markNamedPart(makeMesh('boomerang_wood_rib', spineGeo, matWoodDark));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // ---- 2. Ergonomic Wrapped Grip & Counterweight Pommel (Locked at [0, 0, 0]) ----
    const gripSleeveGeo = makeRoundedBox(L.bodyThickX + 0.016 * S, L.gripLen, L.wingHalfW * 1.92, 0.014 * S, 2, 2.45);
    const gripSleeve = markNamedPart(makeMesh('boomerang_grip_sleeve', gripSleeveGeo, matGrip));
    animGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(() => L.rGrip + 0.009 * S, -L.gripLen * 0.44, L.gripLen * 0.44, {
        turns: 5, samples: 44, thickness: 0.0055 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap'
    });
    const spiralMesh = makeMesh('boomerang_grip_wrap', spiralGeo, matWoodDark);
    spiralMesh.scale.set(0.84, 1.0, 1.24);
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyThickX + 0.026 * S, 0.024 * S, L.wingHalfW * 2.08, 0.007 * S, 2, 2.5));
    const ferruleTop = markNamedPart(makeMesh('grip_ferrule_top', ferruleGeo, matBrass));
    ferruleTop.position.set(0, L.gripLen * 0.5 + 0.006 * S, 0);
    animGroup.add(ferruleTop);
    const ferruleBot = markNamedPart(makeMesh('grip_ferrule_bot', ferruleGeo, matBrass));
    ferruleBot.position.set(0, -L.gripLen * 0.5 - 0.006 * S, 0);
    animGroup.add(ferruleBot);
    ferruleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyThickX + 0.022 * S, 0.052 * S, L.wingHalfW * 1.72, 0.014 * S, 2, 2.45));
    const pommelCap = markNamedPart(makeMesh('boomerang_pommel_cap', pommelGeo, matIron));
    pommelCap.position.set(0, L.vBot + 0.012 * S, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        pRiv.position.set(sx * (L.bodyThickX * 0.5 + 0.012 * S), L.vBot + 0.012 * S, 0);
        animGroup.add(pRiv);
    }

    // ---- 3. Chunky Brass Elbow Collar, Rivets & Rotating Gale Core (`core_pivot`) ----
    const elbowCenterY = L.lowerLen + 0.012 * S;
    const elbowCenterZ = -0.006 * S;
    const bisectorPitchX = upperPitchX * 0.5;

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyThickX + 0.022 * S, 0.072 * S, L.elbowHalfW * 2.38, 0.014 * S, 2, 2.45), 0.14);
    const elbowCollar = markNamedPart(makeMesh('boomerang_elbow_collar', collarGeo, matBrass));
    elbowCollar.position.set(0, elbowCenterY, elbowCenterZ);
    elbowCollar.rotation.x = bisectorPitchX;
    animGroup.add(elbowCollar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`elbow_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            const offZ = sz * L.elbowHalfW * 0.88;
            riv.position.set(
                sx * (L.bodyThickX * 0.5 + 0.013 * S),
                elbowCenterY - Math.sin(bisectorPitchX) * offZ,
                elbowCenterZ + Math.cos(bisectorPitchX) * offZ
            );
            animGroup.add(riv);
        }
    }

    // Sculpted circular brass bezels on both +X and -X faces
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRing * 1.12, 0], [L.rRing * 1.18, 0.010 * S],
        [L.rRing * 0.92, 0.016 * S], [L.rRing * 0.74, 0.012 * S], [0, 0.012 * S]
    ], 18));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matIron);
        bezel.position.set(sx * (L.bodyThickX * 0.5 + 0.006 * S), elbowCenterY, elbowCenterZ);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, elbowCenterY, elbowCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('boomerang_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.55, 1.0, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rRing * 0.92, 0.0055 * S, 6, 16);
    const coreRing = makeMesh('boomerang_core_ring', coreRingGeo, matBrass);
    coreRing.rotation.y = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // ---- 4. Upper Wing Bands, Tip Cap & Painted Tribal Medallion Plaques ----
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyThickX + 0.018 * S, 0.028 * S, L.wingHalfW * 2.02, 0.007 * S, 2, 2.5));
    for (const [idx, frac] of [0.28, 0.72].entries()) {
        const band = markNamedPart(makeMesh(`upper_wing_band_${idx + 1}`, bandGeo, matBrass));
        band.position.set(0, L.lowerLen + L.dirV * L.upperLen * frac, L.dirU * L.upperLen * frac);
        band.rotation.x = L.upperPitchX;
        animGroup.add(band);
    }
    bandGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyThickX + 0.018 * S, 0.072 * S, L.wingHalfW * 1.66, 0.016 * S, 2, 2.45), 0.14);
    const tipCap = markNamedPart(makeMesh('upper_wingtip_cap', tipCapGeo, matIron));
    tipCap.position.set(0, L.lowerLen + L.dirV * L.upperLen * 0.93, L.dirU * L.upperLen * 0.93);
    tipCap.rotation.x = L.upperPitchX;
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const tRiv = makeMesh(`tip_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        tRiv.position.set(
            sx * (L.bodyThickX * 0.5 + 0.011 * S),
            L.lowerLen + L.dirV * L.upperLen * 0.91,
            L.dirU * L.upperLen * 0.91
        );
        animGroup.add(tRiv);
    }
    rivetGeo.dispose();

    const decalMat = makeCanvasDecal('mat_bmg_motif', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        // Outback/gale dot ring
        ctx2d.fillStyle = pal.paint;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * h * 0.31, 6, 0, Math.PI * 2);
            ctx2d.fill();
        }
        // Central stylized gale swirl
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = 0; i <= 28; i++) {
            const t = i / 28;
            const ang = t * Math.PI * 3.1;
            const rad = t * w * 0.22;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.18, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const plaqueRadius = L.wingHalfW * 0.72;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [plaqueRadius, 0], [plaqueRadius * 1.04, 0.008 * S], [plaqueRadius * 0.92, 0.011 * S], [0, 0.011 * S]
    ], 16));
    const plaqueY = L.lowerLen + L.dirV * L.upperLen * 0.50;
    const plaqueZ = L.dirU * L.upperLen * 0.50;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const plaque = makeMesh(`upper_wing_plaque_${sideTag}`, plaqueGeo, matBrass);
        plaque.position.set(sx * (L.bodyThickX * 0.5 + 0.002 * S), plaqueY, plaqueZ);
        plaque.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(plaque);
        mountSurfaceDecal(`upper_wing_motif_${sideTag}`, plaque, decalMat, [plaqueRadius * 1.68, plaqueRadius * 1.68], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // ---- 5. Structure Variants: Forged Gale Blades / Ceremonial Rings / Skinned Tassel ----
    if (L.hasBlades) {
        const bladePts = [
            [elbowOuterU + 0.012 * S, elbowOuterV - 0.010 * S],
            [elbowOuterU - 0.036 * S, elbowOuterV + 0.028 * S],
            [uMid + nOutU * (L.wingHalfW + 0.044 * S), vMid + nOutV * (L.wingHalfW + 0.044 * S)],
            [uNearTip + nOutU * (L.wingHalfW + 0.034 * S), vNearTip + nOutV * (L.wingHalfW + 0.034 * S)],
            [L.tipU + L.dirU * 0.046 * S + nOutU * 0.012 * S, L.tipV + L.dirV * 0.046 * S + nOutV * 0.012 * S],
            [uNearTip + nOutU * (L.wingHalfW * 0.55), vNearTip + nOutV * (L.wingHalfW * 0.55)],
            [uMid + nOutU * (L.wingHalfW * 0.55), vMid + nOutV * (L.wingHalfW * 0.55)]
        ];
        const upperBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(bladePts, L.bodyThickX * 0.48, 0.007 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        })), 0.16);
        animGroup.add(markNamedPart(makeMesh('boomerang_gale_blade_upper', upperBladeGeo, matBlade)));
        upperBladeGeo.dispose();

        const lowerBladePts = [
            [-L.wingHalfW * 0.58, L.lowerLen * 0.18],
            [-L.wingHalfW - 0.034 * S, L.lowerLen * 0.44],
            [elbowOuterU - 0.030 * S, elbowOuterV - 0.018 * S],
            [-L.wingHalfW * 0.52, elbowOuterV - 0.045 * S]
        ];
        const lowerBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(lowerBladePts, L.bodyThickX * 0.46, 0.006 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        })), 0.15);
        animGroup.add(markNamedPart(makeMesh('boomerang_gale_blade_lower', lowerBladeGeo, matBlade)));
        lowerBladeGeo.dispose();

        const tipSpurGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.bodyThickX * 0.52, 0.048 * S, 0.034 * S, 0.006 * S, 2, 2.5)), 0.15);
        const tipSpur = makeMesh('boomerang_tip_spur', tipSpurGeo, matBlade);
        tipSpur.position.set(0, L.tipV + L.dirV * 0.032 * S, L.tipU + L.dirU * 0.032 * S);
        tipSpur.rotation.x = L.upperPitchX;
        animGroup.add(tipSpur);
        tipSpurGeo.dispose();
    }

    if (L.isCeremonial) {
        const crestRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 6, 14);
        for (const [idx, frac] of [0.34, 0.66].entries()) {
            const cRing = makeMesh(`ceremonial_ring_${idx + 1}`, crestRingGeo, matBrass);
            cRing.position.set(
                0,
                L.lowerLen + L.dirV * L.upperLen * frac + nOutV * (L.wingHalfW + 0.018 * S),
                L.dirU * L.upperLen * frac + nOutU * (L.wingHalfW + 0.018 * S)
            );
            cRing.rotation.y = Math.PI * 0.5;
            animGroup.add(cRing);
        }
        crestRingGeo.dispose();

        const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        const tipGem = makeMesh('ceremonial_tip_gem', tipGemGeo, matGem, false);
        tipGem.position.set(0, L.tipV + L.dirV * 0.022 * S, L.tipU + L.dirU * 0.022 * S);
        animGroup.add(tipGem);
        tipGemGeo.dispose();
    }

    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('boomerang_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, L.vBot - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.vBot - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('boomerang_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.018 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // ---- 6. Sockets & Analytical Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipV + L.dirV * 0.025 * S, L.tipU + L.dirU * 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_boomerang_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}