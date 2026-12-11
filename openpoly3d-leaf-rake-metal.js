// Asset: openpoly3d_leaf_rake_metal | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: A highly stylized, chunky metal leaf rake (pencakar daun besi) with G2 vinyl bevels.
// Archetype: handheld_weapon | RigClass: handheld_showcase | Pivot: grip-center | alignMode: locked

export const meta = {
    id: 'openpoly3d_leaf_rake_metal',
    name: 'Industrial Metal Leaf Rake',
    pack: 'farm',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional'],
    sceneTags: ['tool', 'rake', 'farm', 'garden', 'industrial', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.10 },
        headWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.05 },
        tineCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasReinforcementBar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Yard Rake', values: { rarity: 'rare', accentColor: '', handleLength: 1.25, headWidth: 0.42, tineCount: 9, hasReinforcementBar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handy Hand Rake', values: { rarity: 'common', accentColor: '', handleLength: 0.95, headWidth: 0.32, tineCount: 7, hasReinforcementBar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Industrial Yard Sweeper', values: { rarity: 'epic', accentColor: '', handleLength: 1.55, headWidth: 0.52, tineCount: 11, hasReinforcementBar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Toxic Waste Scraper', values: { rarity: 'epic', accentColor: '#00E5FF', handleLength: 1.25, headWidth: 0.46, tineCount: 9, hasReinforcementBar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Duty Groomer', values: { rarity: 'rare', accentColor: '#FF9E2C', handleLength: 1.15, headWidth: 0.48, tineCount: 11, hasReinforcementBar: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_wheelbarrow', 'industrial_pitchfork', 'farm_storage_shed', 'wooden_crate_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        buildSculptedWeaponGrip, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.95, 1.55, 1.25);
    const headWidth = clamp(options.headWidth, 0.32, 0.52, 0.42);
    const tineCount = clamp(options.tineCount, 7, 11, 9);
    const hasReinforcementBar = options.hasReinforcementBar !== undefined ? Boolean(options.hasReinforcementBar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, handleLength, headWidth, tineCount, hasReinforcementBar, nightMode, scale: S });

    const PALETTES = {
        common: { metal: '#7A828E', handle: '#6E4726', trim: '#3A414A', glow: '#FF9E2C' },
        rare: { metal: '#B8C4D0', handle: '#9C6B3F', trim: '#2E333B', glow: '#00E5FF' },
        epic: { metal: '#DCE4EC', handle: '#3A414A', trim: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLen: handleLength * S,
        gripR: 0.024 * S,
        headW: headWidth * S,
        headH: 0.18 * S,
        tineThick: 0.012 * S,
        socketH: 0.12 * S,
        braceW: (headWidth * 0.82) * S
    });

    const matMetal = makeMat('mat_rake_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matHandle = makeMat('mat_rake_handle', 'wood_natural', { color: pal.handle, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_rake_trim', 'metal_hardware', { color: pal.trim, roughness: 0.35, metalness: 0.45 });
    const matEmissive = makeMat('mat_rake_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rake_metal) matByName.mat_rake_metal.color.set(p.metal);
        if (matByName.mat_rake_handle) matByName.mat_rake_handle.color.set(p.handle);
        if (matByName.mat_rake_trim) matByName.mat_rake_trim.color.set(p.trim);
        if (matByName.mat_rake_glow) {
            matByName.mat_rake_glow.color.set(g);
            setDayEmissive(matByName.mat_rake_glow, g, 0.2);
            setNightEmissive(matByName.mat_rake_glow, g, 1.5);
        }
    });

    // 1. Shaft / Handle & End Cap
    const handleYStart = -L.totalLen * 0.45;
    const handleYEnd = L.totalLen * 0.55 - L.socketH;
    const handleLen = handleYEnd - handleYStart;

    const handleRes = buildSculptedWeaponGrip({ grip: matHandle, metal: matTrim, gem: matEmissive }, {
        scale: S, length: handleLen, radius: L.gripR, wrapStyle: 'ribbed_wood'
    });
    handleRes.group.position.set(0, handleYStart + handleLen * 0.5, 0);
    animGroup.add(markNamedPart(handleRes.group));

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.3, 0.024 * S, L.gripR * 2.3, 0.008 * S, 2, 2.5));
    const endCap = makeMesh('rake_end_cap', endCapGeo, matTrim);
    endCap.position.set(0, handleYStart, 0);
    animGroup.add(endCap);
    endCapGeo.dispose();

    // 2. Tapered Collar/Socket attaching the handle to the rake head
    const socketY = handleYEnd + L.socketH * 0.5;
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.socketH * 0.5],
        [L.gripR * 1.15, -L.socketH * 0.5],
        [L.gripR * 1.35, 0],
        [L.gripR * 1.55, L.socketH * 0.5],
        [0, L.socketH * 0.5]
    ], 12));
    const socketMesh = markNamedPart(makeMesh('rake_collar_socket', socketGeo, matTrim));
    socketMesh.position.set(0, socketY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    // 3. Triangular / Fan Base Plate
    const baseWidth = L.headW * 0.22;
    const baseHeight = 0.075 * S;
    const baseThickness = 0.026 * S;
    const basePlateY = handleYEnd + L.socketH + baseHeight * 0.5;
    
    const basePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.gripR * 1.55, -baseHeight * 0.5],
        [L.gripR * 1.55, -baseHeight * 0.5],
        [baseWidth, baseHeight * 0.5],
        [-baseWidth, baseHeight * 0.5]
    ], baseThickness, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const basePlate = markNamedPart(makeMesh('rake_base_plate', basePlateGeo, matMetal));
    basePlate.position.set(0, basePlateY, 0);
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    // 4. Decal on the Rake Base Plate
    const decalMat = makeCanvasDecal('mat_rake_brand', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        ctx2d.fillStyle = glowHex;
        // Draw an organic leaf shape
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.bezierCurveTo(w * 0.8, h * 0.2, w * 0.85, h * 0.7, w * 0.5, h * 0.85);
        ctx2d.bezierCurveTo(w * 0.15, h * 0.7, w * 0.2, h * 0.2, w * 0.5, h * 0.15);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('rake_brand_decal', basePlate, decalMat, [0.048 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.014 * S, parent: animGroup });

    // 5. Spring Tines (The metal fingers for leaf raking)
    const tinesPivotY = basePlateY + baseHeight * 0.5;
    const tinesLen = L.headH;
    const tineSegments = 5;

    for (let i = 0; i < tineCount; i++) {
        const t = tineCount > 1 ? i / (tineCount - 1) : 0.5;
        const normX = t * 2.0 - 1.0; // [-1.0, 1.0]
        const endX = normX * (L.headW * 0.5);
        const startX = normX * baseWidth;

        // Path sweeps outward linearly on X, sweeps upward/forward curving towards -Z
        const pathPoints = [];
        for (let s = 0; s <= tineSegments; s++) {
            const frac = s / tineSegments;
            const px = startX + (endX - startX) * frac;
            // Linear progression upward in Y
            const py = tinesPivotY + tinesLen * frac;
            // Gentle hook sweep curving into -Z (clawing/raking posture)
            let pz = 0;
            if (frac > 0.5) {
                const curvedFrac = (frac - 0.5) / 0.5;
                pz = -0.052 * S * Math.pow(curvedFrac, 2.5);
            }
            pathPoints.push(new THREE.Vector3(px, py, pz));
        }

        // Generate tapered beveled profile for each metal tine
        const tineProfile = [
            [-L.tineThick * 0.45, -L.tineThick * 0.2],
            [L.tineThick * 0.45, -L.tineThick * 0.2],
            [L.tineThick * 0.3, L.tineThick * 0.2],
            [-L.tineThick * 0.3, L.tineThick * 0.2]
        ];

        // Extrude each individual tine along the custom path
        const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tineProfile, 0.001, 0.001, {
            preserveNativeUV: true
        }));
        
        // Fit the geometry onto the path manually using simple transform matrices to keep zero-dependencies
        const tineMesh = makeMesh(`rake_tine_${i}`, tineGeo, matMetal);
        
        // Build a skeletal-like chain structure to support future kinematic bends or micro-sag
        const pointsArray = pathPoints.map(p => [p.x, p.y, p.z]);
        const skinnedTineGeo = bakeConvexEdgeHighlight(K.makeTaperedTube(pointsArray, [L.tineThick, L.tineThick * 0.8, L.tineThick * 0.55], 6, 4, {
            profile: 'rect', aspect: 1.35
        }));
        const skinnedTineMesh = markNamedPart(makeMesh(`rake_tine_skinned_${i}`, skinnedTineGeo, matMetal));
        animGroup.add(skinnedTineMesh);
        tineGeo.dispose();
        skinnedTineGeo.dispose();
    }

    // 6. Horizontal Reinforcement Tension Brace Bar
    if (hasReinforcementBar) {
        const braceY = tinesPivotY + tinesLen * 0.52;
        const braceThickness = 0.016 * S;
        const braceWidthX = L.braceW;

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceThickness * 1.5, braceThickness, braceWidthX, 0.005 * S, 2, 2.5));
        const braceMesh = markNamedPart(makeMesh('rake_tension_brace', braceGeo, matTrim));
        braceMesh.position.set(0, braceY, -0.015 * S);
        animGroup.add(braceMesh);
        braceGeo.dispose();

        // Dual mounting rivets holding the brace to the outer tines
        for (const sx of [-1, 1]) {
            const rivetGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 6);
            const rivet = makeMesh(`brace_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
            rivet.position.set(sx * (braceWidthX * 0.46), braceY, -0.015 * S);
            rivet.rotation.x = Math.PI * 0.5;
            animGroup.add(rivet);
            rivetGeo.dispose();
        }
    }

    // 7. Visual Core / Magic Lantern indicator
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, basePlateY + 0.046 * S, 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    corePivot.add(makeMesh('rake_core_indicator', gemGeo, matEmissive, false));
    gemGeo.dispose();

    // Standard Socket Tag layout conforming strictly to hand-grip rules
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, handleYEnd * 0.5, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tinesPivotY + tinesLen, -0.052 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_rake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}