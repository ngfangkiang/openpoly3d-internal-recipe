// Asset: colossal_iron_slab_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Colossal dark-iron slab greatsword with faceted steel bevels, bolted ricasso collar, forge-ember core, and optional chain/tassel wrap.
// Rig: handheld_showcase (grip-center locked, two-handed grip_offhand, core_pivot, skinned tassel_pivot).

export const meta = {
    id: 'colossal_iron_slab_greatsword',
    name: 'Colossal Iron Slab Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'iron', 'slab', 'dwarf_veteran', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'ember_black', 'ancient_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.34, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasChainWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dragonslayer Iron Slab',
            values: { finish: 'forged_iron', accentColor: '', bladeLength: 1.12, bladeWidth: 0.26, hasChainWrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Executioner Cleaver',
            values: { finish: 'ancient_steel', accentColor: '', bladeLength: 0.90, bladeWidth: 0.22, hasChainWrap: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Colossus Buster Slab',
            values: { finish: 'forged_iron', accentColor: '', bladeLength: 1.34, bladeWidth: 0.34, hasChainWrap: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Molten Forge Slab',
            values: { finish: 'ember_black', accentColor: '#FF6B00', bladeLength: 1.16, bladeWidth: 0.28, hasChainWrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unchained Broadslab',
            values: { finish: 'ancient_steel', accentColor: '#00E5FF', bladeLength: 1.04, bladeWidth: 0.32, hasChainWrap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ironclad_berserker_knight', 'forged_iron_tower_shield', 'ember_forge_anvil', 'battle_scarred_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'ember_black', 'ancient_steel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.90, 1.34, 1.12);
    const bladeWidth = clamp(options.bladeWidth, 0.20, 0.34, 0.26);
    const hasChainWrap = options.hasChainWrap !== undefined ? Boolean(options.hasChainWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeWidth, hasChainWrap, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        forged_iron: { slab: '#3A414A', edge: '#B8C4D0', brass: '#C99646', grip: '#5A3A22', cloth: '#9E343E', glow: '#FF7A26' },
        ember_black: { slab: '#282C34', edge: '#9CA8B8', brass: '#B07B3C', grip: '#3D271B', cloth: '#7A242E', glow: '#FF6B00' },
        ancient_steel: { slab: '#4F5966', edge: '#D0DCE8', brass: '#D4A24C', grip: '#61422B', cloth: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.36 * S,
        rGrip: 0.027 * S,
        rRivet: 0.013 * S,
        rPommelRing: 0.025 * S,
        guardW: bladeWidth * 1.48 * S,
        guardH: 0.105 * S,
        guardThickX: 0.092 * S,
        ricassoW: bladeWidth * 1.14 * S,
        ricassoH: 0.135 * S,
        ricassoThickX: 0.084 * S,
        bladeLen: bladeLength * S,
        bladeWBase: bladeWidth * 0.96 * S,
        bladeWShoulder: bladeWidth * 1.06 * S,
        bladeThickX: 0.068 * S,
        spineW: bladeWidth * 0.56 * S,
        spineThickX: 0.078 * S,
        hasChainWrap
    });

    const matIronSlab = makeMat('mat_slab_iron', 'primary_surface', {
        color: pal.slab, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBladeEdge = makeMat('mat_slab_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrassTrim = makeMat('mat_slab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_slab_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_slab_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_slab_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slab_iron) matByName.mat_slab_iron.color.set(p.slab);
        if (matByName.mat_slab_edge) matByName.mat_slab_edge.color.set(p.edge);
        if (matByName.mat_slab_brass) matByName.mat_slab_brass.color.set(p.brass);
        if (matByName.mat_slab_grip) matByName.mat_slab_grip.color.set(p.grip);
        if (matByName.mat_slab_cloth) matByName.mat_slab_cloth.color.set(p.cloth);
        if (matByName.mat_slab_ember) {
            matByName.mat_slab_ember.color.set(g);
            setDayEmissive(matByName.mat_slab_ember, g, 0.28);
            setNightEmissive(matByName.mat_slab_ember, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIronSlab, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const dividerGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const gripDivider = makeMesh('weapon_grip_divider', dividerGeo, matBrassTrim);
    gripDivider.position.set(0, -0.068 * S, 0);
    animGroup.add(gripDivider);
    dividerGeo.dispose();

    const pommelBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, -0.052 * S], [0.042 * S, -0.052 * S], [0.056 * S, -0.018 * S],
        [0.036 * S, 0.022 * S], [-0.036 * S, 0.022 * S], [-0.056 * S, -0.018 * S]
    ], 0.066 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelBlock = markNamedPart(makeMesh('weapon_pommel_block', pommelBlockGeo, matIronSlab));
    pommelBlock.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelBlock);
    pommelBlockGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const pommelCap = makeMesh('weapon_pommel_cap', pommelCapGeo, matBrassTrim);
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.062 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const guardY = gripRes.topY + 0.032 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.88, -0.036 * S], [-hw * 0.35, -0.046 * S], [0, -0.054 * S],
        [hw * 0.35, -0.046 * S], [hw * 0.88, -0.036 * S], [hw, 0.018 * S],
        [hw * 0.90, 0.056 * S], [hw * 0.38, 0.046 * S], [0, 0.062 * S],
        [-hw * 0.38, 0.046 * S], [-hw * 0.90, 0.056 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matIronSlab));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const guardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.064 * S, 0.052 * S, 0.012 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, guardCapGeo, matBrassTrim);
        cap.position.set(0, guardY + 0.012 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBladeEdge);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    guardCapGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.072 * S, 0.010 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrassTrim);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    gemGeo.scale(1.12, 0.92, 0.92);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const ricassoY = guardY + 0.092 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.014 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matIronSlab));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX + 0.014 * S, 0.024 * S, L.ricassoW + 0.014 * S, 0.007 * S, 2, 2.4));
    for (const [idx, dy] of [-0.042 * S, 0.044 * S].entries()) {
        const strap = makeMesh(`ricasso_strap_${idx}`, strapGeo, matBrassTrim);
        strap.position.set(0, ricassoY + dy, 0);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ricasso_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBladeEdge);
            bolt.position.set(sx * (L.ricassoThickX * 0.50 + 0.006 * S), ricassoY, sz * (L.ricassoW * 0.36));
            animGroup.add(bolt);
        }
    }

    const slabDecalMat = makeCanvasDecal('mat_slab_etching', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.slab;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.edge;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35 });
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`weapon_ricasso_crest_${face === '+x' ? 'l' : 'r'}`, ricasso, slabDecalMat, [0.068 * S, 0.068 * S], {
            face, surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const bladeBaseY = ricassoY + 0.042 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.22
    ), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_slab_blade', bladeGeo, matBladeEdge));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineLen = L.bladeLen * 0.74;
    const spineHalfW = L.spineW * 0.5;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-spineHalfW, 0], [spineHalfW, 0], [spineHalfW * 0.94, spineLen * 0.86],
        [0, spineLen], [-spineHalfW * 0.94, spineLen * 0.86]
    ], L.spineThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_slab_spine', spineGeo, matIronSlab));
    spineMesh.position.set(0, bladeBaseY + 0.006 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerH = L.bladeLen * 0.46;
    const fullerW = L.spineW * 0.44;
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.018 * S, fullerH, fullerW, 0.014 * S, 0.006 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`weapon_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matIronSlab);
        fuller.position.set(sx * (L.spineThickX * 0.5 + 0.002 * S), bladeBaseY + spineLen * 0.44, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX + 0.016 * S, 0.026 * S, L.spineW * 1.12, 0.007 * S, 2, 2.4));
    for (const [idx, frac] of [0.18, 0.44, 0.70].entries()) {
        const ribY = bladeBaseY + spineLen * frac;
        const rib = makeMesh(`weapon_spine_rib_${idx}`, ribGeo, matBrassTrim);
        rib.position.set(0, ribY, 0);
        animGroup.add(rib);
        for (const sx of [-1, 1]) {
            const stud = makeMesh(`spine_rib_stud_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBladeEdge);
            stud.position.set(sx * (L.spineThickX * 0.5 + 0.009 * S), ribY, 0);
            animGroup.add(stud);
        }
    }
    ribGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.068 * S, 0.020 * S, 0.004 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        for (const [idx, frac] of [0.31, 0.57].entries()) {
            const rune = makeMesh(`weapon_ember_rune_${sx > 0 ? 'l' : 'r'}_${idx}`, runeGeo, matEmber, false);
            rune.position.set(sx * (L.spineThickX * 0.5 + 0.008 * S), bladeBaseY + spineLen * frac, 0);
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    const catcherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0.024 * S], [0.072 * S, 0.088 * S], [0.032 * S, 0.118 * S], [0, 0.092 * S]
    ], L.bladeThickX * 0.86, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bladeCatcher = markNamedPart(makeMesh('weapon_blade_catcher', catcherGeo, matIronSlab));
    bladeCatcher.position.set(0, bladeBaseY + L.bladeLen * 0.16, L.bladeWBase * 0.46);
    animGroup.add(bladeCatcher);
    catcherGeo.dispose();

    rivetGeo.dispose();

    if (hasChainWrap) {
        const shackleGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
        const shackle = makeMesh('weapon_shackle_ring', shackleGeo, matIronSlab);
        shackle.position.set(0, ricassoY + 0.020 * S, L.ricassoW * 0.5 + 0.016 * S);
        shackle.rotation.y = Math.PI * 0.5;
        animGroup.add(shackle);

        const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 7, 12);
        for (let i = 0; i < 3; i++) {
            const link = makeMesh(`weapon_chain_link_${i}`, linkGeo, matBrassTrim);
            link.position.set(0, ricassoY - 0.008 * S - i * 0.030 * S, L.ricassoW * 0.5 + 0.024 * S + i * 0.004 * S);
            link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
            animGroup.add(link);
        }
        shackleGeo.dispose();
        linkGeo.dispose();

        const pommelRingGeo = new THREE.TorusGeometry(L.rPommelRing, 0.007 * S, 8, 14);
        const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matIronSlab);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.082 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.092 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.010 * S, -0.072 * S, -0.012 * S], [0.016 * S, -0.148 * S, -0.018 * S]
        ], [0.020 * S, 0.028 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.125 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}