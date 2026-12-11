// Asset: feathered_war_shield | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'feathered_war_shield',
    name: 'Feathered War Shield',
    pack: 'mesoamerican_ruins',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'feathered_fringe'],
    sceneTags: ['shield', 'feather', 'warrior', 'aztec', 'tribal', 'mesoamerican', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        featherLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        featherDensity: { type: 'number', group: 'structure', default: 16, min: 12, max: 24, step: 4 },
        hasCentralBoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun Priest Aegis', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.32, featherLength: 0.22, featherDensity: 16, hasCentralBoss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.24, featherLength: 0.16, featherDensity: 12, hasCentralBoss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Emperor Chimalli', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.40, featherLength: 0.28, featherDensity: 24, hasCentralBoss: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Nightshield', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.32, featherLength: 0.22, featherDensity: 18, hasCentralBoss: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jaguar Guard Ward', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldRadius: 0.36, featherLength: 0.20, featherDensity: 16, hasCentralBoss: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['macuahuitl_war_club', 'mesoamerican_warrior_mask', 'tribal_totem_spear', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.24, 0.40, 0.32);
    const featherLength = clamp(options.featherLength, 0.16, 0.28, 0.22);
    const featherDensity = clamp(options.featherDensity, 12, 24, 16);
    const hasCentralBoss = options.hasCentralBoss !== undefined ? Boolean(options.hasCentralBoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, featherLength, featherDensity, hasCentralBoss, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Mesoamerican Ruin Palettes
    const PALETTES = {
        rare: { wood: '#6E4726', trim: '#9C6B3F', gold: '#B8C4D0', feathers: '#2F6FD6', leather: '#4A3222', glow: '#2F81F7' },
        epic: { wood: '#3A2838', trim: '#5A4A78', gold: '#A371F7', feathers: '#D4A24C', leather: '#301F2D', glow: '#A371F7' },
        legendary: { wood: '#5A3A22', trim: '#C93B4B', gold: '#D4A24C', feathers: '#3B8C5A', leather: '#3D2513', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shR: shieldRadius * S,
        shThickZ: 0.038 * S,
        fLen: featherLength * S,
        fWidth: 0.052 * S,
        fThick: 0.008 * S,
        gripLen: 0.12 * S,
        gripR: 0.016 * S,
        bossR: 0.082 * S
    });

    // PBR Roughness Ladder
    const matWood = makeMat('mat_sh_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.04, microKind: 'bark' });
    const matTrim = makeMat('mat_sh_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.06 });
    const matGold = makeMat('mat_sh_gold', 'metal_hardware', { color: pal.gold, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matFeathers = makeMat('mat_sh_feathers', 'cloth_accent', { color: pal.feathers, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sh_leather', 'organic_skin', { color: pal.leather, roughness: 0.72, metalness: 0.05, microKind: 'leather' });
    const matGem = makeMat('mat_sh_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sh_wood) matByName.mat_sh_wood.color.set(p.wood);
        if (matByName.mat_sh_trim) matByName.mat_sh_trim.color.set(p.trim);
        if (matByName.mat_sh_gold) matByName.mat_sh_gold.color.set(p.gold);
        if (matByName.mat_sh_feathers) matByName.mat_sh_feathers.color.set(p.feathers);
        if (matByName.mat_sh_leather) matByName.mat_sh_leather.color.set(p.leather);
        if (matByName.mat_sh_gem) {
            matByName.mat_sh_gem.color.set(g);
            setDayEmissive(matByName.mat_sh_gem, g, 0.2);
            setNightEmissive(matByName.mat_sh_gem, g, 1.5);
        }
    });

    // 1. SHIELD MAIN BASE (Thick cylindrical disc with beveled edge)
    const baseGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.shR, L.shR, L.shThickZ, 32, 1));
    baseGeo.rotateX(Math.PI / 2); // Align cylinder axis along Z (shield faces +Z)
    const mainBase = markNamedPart(makeMesh('shield_base_body', baseGeo, matWood));
    animGroup.add(mainBase);
    baseGeo.dispose();

    // 2. FRONT TRIM & BORDERS (Gold/bronze outer rim protecting wood)
    const rimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.shR, 0.016 * S, 8, 36));
    const rim = makeMesh('shield_outer_rim', rimGeo, matGold);
    rim.position.z = L.shThickZ * 0.5 + 0.002 * S;
    animGroup.add(rim);
    rimGeo.dispose();

    // Secondary inner trim ring
    const innerRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.shR * 0.72, 0.010 * S, 6, 32));
    const innerRim = makeMesh('shield_inner_rim', innerRimGeo, matTrim);
    innerRim.position.z = L.shThickZ * 0.5 + 0.004 * S;
    animGroup.add(innerRim);
    innerRimGeo.dispose();

    // 3. FRONT DETAILS & CHIMALLI DECALS / GRAPHICS
    const motifMat = makeCanvasDecal('mat_sh_motif', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.wood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.gold;
        // Draw step pyramid stair graphic (Mesoamerican fret/motif)
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.1, h * 0.9);
        ctx2d.lineTo(w * 0.3, h * 0.9);
        ctx2d.lineTo(w * 0.3, h * 0.7);
        ctx2d.lineTo(w * 0.5, h * 0.7);
        ctx2d.lineTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.7, h * 0.5);
        ctx2d.lineTo(w * 0.7, h * 0.9);
        ctx2d.lineTo(w * 0.9, h * 0.9);
        ctx2d.lineTo(w * 0.9, h * 0.1);
        ctx2d.lineTo(w * 0.1, h * 0.1);
        ctx2d.closePath();
        ctx2d.fill();
        // Emissive-aligned glyph details
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(w * 0.2, h * 0.2, w * 0.6, h * 0.6);
    }, { width: 512, height: 512, roughness: 0.60, metalness: 0.15 });

    // Mount Central Emblem Decal
    mountSurfaceDecal('shield_emblem', mainBase, motifMat, [L.shR * 1.1 * S, L.shR * 1.1 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Central Boss & Sacred Gem
    if (hasCentralBoss) {
        const bossGeo = bakeConvexEdgeHighlight(new THREE.ConeGeometry(L.bossR, 0.052 * S, 8));
        bossGeo.rotateX(Math.PI / 2);
        const boss = makeMesh('shield_central_boss', bossGeo, matGold);
        boss.position.z = L.shThickZ * 0.5 + 0.024 * S;
        animGroup.add(boss);
        bossGeo.dispose();

        // Energy gem core mounted at the very tip of the golden boss
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.shThickZ * 0.5 + 0.07 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
        const gem = makeMesh('shield_core_gem', gemGeo, matGem, false);
        corePivot.add(gem);
        gemGeo.dispose();
    }

    // 4. CHUNKY STYLIZED FEATHER FRINGE
    // We attach procedural beveled/tapered flat feathers fanning outwards around the circumference.
    // Aztec Chimalli has feathers draping gracefully on the lower quadrant.
    const featherPoints = [
        [0, 0],
        [-L.fWidth * 0.4, L.fLen * 0.3],
        [-L.fWidth * 0.5, L.fLen * 0.85],
        [0, L.fLen],
        [L.fWidth * 0.5, L.fLen * 0.85],
        [L.fWidth * 0.4, L.fLen * 0.3]
    ];
    const featherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(featherPoints, L.fThick, 0.003 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));

    for (let i = 0; i < featherDensity; i++) {
        // Mesoamerican war shields typically drape feathers on the lower half (180 to 360 deg)
        // Let's fan them out dynamically around the bottom quadrant
        const angleFrac = i / (featherDensity - 1);
        const minAngle = Math.PI + 0.15; // Bottom-left
        const maxAngle = Math.PI * 2 - 0.15; // Bottom-right
        const angle = minAngle + angleFrac * (maxAngle - minAngle);

        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        // Mount offset pivot for each feather
        const fName = `feather_${i}`;
        const rad = L.shR - 0.016 * S;
        const fx = cos * rad;
        const fy = sin * rad;

        // Position slightly behind the golden outer rim
        const fz = -L.shThickZ * 0.12;

        const fPivot = markNamedPart(makeBonePivot(`${fName}_pivot`, animGroup, [fx, fy, fz], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] }
        }));
        
        const fMesh = makeMesh(`${fName}_mesh`, featherGeo, matFeathers);
        // Point the feather outward (+Y local points away from base)
        fMesh.rotation.z = angle - Math.PI / 2;
        fPivot.add(fMesh);
    }
    featherGeo.dispose();

    // 5. SHIELD BACK DETAIL (SHIELD_BACK_FLAT Redline Safeguard)
    // Avoid flat back planes. We sculpt leather-wrapped handles, arm cuffs, and supporting struts.
    const backGroup = new THREE.Group();
    backGroup.position.z = -L.shThickZ * 0.5 - 0.004 * S;

    // Cross-bar solid wood handle structure
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shR * 1.34, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const handleBar = makeMesh('shield_back_support_bar', barGeo, matTrim);
    backGroup.add(handleBar);
    barGeo.dispose();

    // Center handle wrapped leather grip
    const gripGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.gripR, L.gripR, L.gripLen, 12, 1));
    gripGeo.rotateZ(Math.PI / 2); // Oriented horizontally across
    const handleGrip = makeMesh('shield_back_leather_grip', gripGeo, matLeather);
    backGroup.add(handleGrip);
    gripGeo.dispose();

    // Forearm strap arch (for the holding arm to slide in)
    const strapPoints = [];
    const strapW = L.gripLen * 0.85;
    for (let j = 0; j <= 8; j++) {
        const theta = (j / 8) * Math.PI;
        const sx = -L.shR * 0.42 + Math.cos(theta) * (strapW * 0.4);
        const sz = -Math.sin(theta) * (0.046 * S);
        strapPoints.push(new THREE.Vector3(sx, 0, sz));
    }
    const strapGeo = bakeConvexEdgeHighlight(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strapPoints), 8, 0.006 * S, 6, false));
    const forearmStrap = makeMesh('shield_back_strap', strapGeo, matLeather);
    backGroup.add(forearmStrap);
    strapGeo.dispose();

    animGroup.add(backGroup);

    // 6. SOCKETS, COLLIDERS AND METRICS
    // Lock grip socket exactly at [0,0,0] with +Z facing forward (into shield face)
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('shield_center_vfx', animGroup, [0, 0, L.shThickZ * 0.5 + 0.09 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    // Single low-poly analytical primitive encapsulating shield base
    addAutoCollider(animGroup, { name: 'col_shield_base', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}