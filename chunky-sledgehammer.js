// Asset: chunky_sledgehammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'chunky_sledgehammer',
    name: 'Long Handle Sledgehammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'sledgehammer', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        hasReinforcedCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forgemaster Sledge', values: { rarity: 'legendary', accentColor: '', handleLength: 0.96, headWidth: 0.32, hasReinforcedCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Prospector Mallet', values: { rarity: 'rare', accentColor: '', handleLength: 0.76, headWidth: 0.24, hasReinforcedCollar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Breaker', values: { rarity: 'legendary', accentColor: '', handleLength: 1.16, headWidth: 0.40, hasReinforcedCollar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Shatterer', values: { rarity: 'epic', accentColor: '#FF9E2C', handleLength: 0.96, headWidth: 0.34, hasReinforcedCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolition Breaker', values: { rarity: 'epic', accentColor: '#00E5FF', handleLength: 0.88, headWidth: 0.36, hasReinforcedCollar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'aegis_kite_shield', 'stylized_treasure_chest', 'cave_mining_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.76, 1.16, 0.96);
    const headWidth = clamp(options.headWidth, 0.24, 0.40, 0.32);
    const hasReinforcedCollar = options.hasReinforcedCollar !== undefined ? Boolean(options.hasReinforcedCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, handleLength, headWidth, hasReinforcedCollar, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Color Palette based on rarity
    const PALETTES = {
        rare: { headMetal: '#525964', ironTrim: '#3A414A', gripLeather: '#5A3A22', brassAcc: '#8E99A8', coreglow: '#2F6FD6' },
        epic: { headMetal: '#3A414A', ironTrim: '#232732', gripLeather: '#3A2838', brassAcc: '#A371F7', coreglow: '#A371F7' },
        legendary: { headMetal: '#3A414A', ironTrim: '#2E333B', gripLeather: '#4A3222', brassAcc: '#D4A24C', coreglow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.coreglow);

    const L = strictLayout({
        S,
        gripLen: 0.32 * S,
        gripR: 0.024 * S,
        shaftLen: handleLength * S,
        headW: headWidth * S,
        headH: 0.16 * S,
        headD: 0.16 * S,
        collarH: 0.14 * S
    });

    // PBR Materials Setup
    const matHead = makeMat('mat_ham_head', 'metal_hardware', { color: pal.headMetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 });
    const matTrim = makeMat('mat_ham_trim', 'metal_hardware', { color: pal.ironTrim, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_ham_grip', 'secondary_trim', { color: pal.gripLeather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_ham_brass', 'metal_hardware', { color: pal.brassAcc, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_ham_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.coreglow);
        if (matByName.mat_ham_head) matByName.mat_ham_head.color.set(p.headMetal);
        if (matByName.mat_ham_trim) matByName.mat_ham_trim.color.set(p.ironTrim);
        if (matByName.mat_ham_brass) matByName.mat_ham_brass.color.set(p.brassAcc);
        if (matByName.mat_ham_gem) {
            matByName.mat_ham_gem.color.set(g);
            setDayEmissive(matByName.mat_ham_gem, g, 0.25);
            setNightEmissive(matByName.mat_ham_gem, g, 1.5);
        }
    });

    // 1. Shaft / Handle Construction (Strictly Y-axis, centered on [0,0,0] grip)
    const shaftBottomY = -0.15 * S;
    const shaftTopY = L.shaftLen + shaftBottomY;

    // Base Wood Handle
    const woodMat = makeMat('mat_ham_shaft', 'wood_natural', { color: '#6E4726', roughness: 0.72, metalness: 0.02 });
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 1.8, L.shaftLen, L.gripR * 1.8, L.gripR * 0.4, 2, 2.5));
    const shaftMesh = markNamedPart(makeMesh('hammer_shaft', shaftGeo, woodMat));
    shaftMesh.position.set(0, (shaftTopY + shaftBottomY) * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Leather Grip Wrapper (Bottom of Shaft)
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    gripRes.group.position.set(0, shaftBottomY + L.gripLen * 0.5, 0);
    animGroup.add(markNamedPart(gripRes.group));

    // 3. Reinforced Collar/Brace (At the neck, just below the hammer head)
    const headCenterY = shaftTopY - L.headH * 0.45;
    if (hasReinforcedCollar) {
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.6, L.collarH, L.gripR * 2.6, 0.012 * S, 2, 2.5));
        const collar = markNamedPart(makeMesh('hammer_collar', collarGeo, matTrim));
        collar.position.set(0, headCenterY - L.headH * 0.5 - L.collarH * 0.35, 0);
        animGroup.add(collar);

        // Decorative brass bolts on collar
        const boltGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const angle of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
            const bolt = makeMesh('collar_bolt', boltGeo, matBrass);
            bolt.position.set(Math.cos(angle) * (L.gripR * 1.35), headCenterY - L.headH * 0.5 - L.collarH * 0.35, Math.sin(angle) * (L.gripR * 1.35));
            animGroup.add(bolt);
        }
        collarGeo.dispose();
        boltGeo.dispose();
    }

    // 4. Massive Sledgehammer Head (Dual-faceted striking poles facing +Z and -Z)
    // We construct a heavily beveled horizontal body along the Z-axis
    const headExtrGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.headD * 0.5, -L.headH * 0.42],
        [-L.headD * 0.35, -L.headH * 0.5],
        [L.headD * 0.35, -L.headH * 0.5],
        [L.headD * 0.5, -L.headH * 0.42],
        [L.headD * 0.5, L.headH * 0.42],
        [L.headD * 0.35, L.headH * 0.5],
        [-L.headD * 0.35, L.headH * 0.5],
        [-L.headD * 0.5, L.headH * 0.42]
    ], L.headW, 0.016 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.15);

    const headMesh = markNamedPart(makeMesh('hammer_head_main', headExtrGeo, matHead));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);
    headExtrGeo.dispose();

    // Reinforced Steel Impact Caps (Z-Axis Striking Faces)
    const capSize = L.headH * 0.88;
    const capThickness = 0.024 * S;
    for (const zDir of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capSize, capThickness, 0.012 * S, 2, 2.5));
        const cap = makeMesh(`striking_cap_${zDir > 0 ? 'fwd' : 'back'}`, capGeo, matTrim);
        cap.position.set(0, headCenterY, zDir * (L.headD * 0.5 + capThickness * 0.45));
        animGroup.add(cap);

        // Asymmetric chip/wear detail on high-impact faces
        if (rarity === 'legendary') {
            const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
            for (const xSide of [-1, 1]) {
                for (const ySide of [-1, 1]) {
                    const riv = makeMesh(`cap_rivet_${zDir}_${xSide}_${ySide}`, rivetGeo, matBrass);
                    riv.position.set(xSide * (capSize * 0.38), headCenterY + ySide * (capSize * 0.38), zDir * (L.headD * 0.52 + capThickness));
                    animGroup.add(riv);
                }
            }
            rivetGeo.dispose();
        }
        capGeo.dispose();
    }

    // 5. Decals / Dwarf Crest Heraldry (Placed on Flat Sides along the X-Axis)
    const dwarfCrestMat = makeCanvasDecal('mat_ham_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.ironTrim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brassAcc;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        
        // Draw runic hammer icon inside the badge
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.4, h * 0.3);
        ctx2d.lineTo(w * 0.6, h * 0.3);
        ctx2d.lineTo(w * 0.6, h * 0.45);
        ctx2d.lineTo(w * 0.4, h * 0.45);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.brassAcc;
        ctx2d.fillRect(w * 0.46, h * 0.45, w * 0.08, h * 0.35);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });

    mountSurfaceDecal('hammer_side_crest_left', headMesh, dwarfCrestMat, [0.08 * S, 0.08 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('hammer_side_crest_right', headMesh, dwarfCrestMat, [0.08 * S, 0.08 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Runic Energy Core / Magical Core Pivot (Embedded on the top crown of the Hammer)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY + L.headH * 0.50 + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    
    // Volumetric Octahedral Crystal Gem
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const coreGem = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 7. Sockets (Handheld Weapon Alignment)
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftBottomY + 0.18 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.headH * 0.6, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    
    // Auto-Generated Collider Box for standard impact mapping
    addAutoCollider(animGroup, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}