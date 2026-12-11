// Asset: double_bladed_twinblade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Vinyl-Chibi Twinblade: dual faceted hero blades, C2 swept guards, central energy core & skinned tassel

export const meta = {
    id: 'double_bladed_twinblade',
    name: 'Double-Bladed Twinblade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_required', 'double_ended', 'energy_core'],
    sceneTags: ['weapon', 'twinblade', 'double_blade', 'polearm', 'ranger', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.80, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.04 },
        hasRingGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eclipse Twinblade', values: { rarity: 'epic', accentColor: '', bladeLength: 0.64, guardWidth: 0.24, hasRingGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Duelist Glaive', values: { rarity: 'rare', accentColor: '', bladeLength: 0.48, guardWidth: 0.18, hasRingGuards: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign War Twinblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.80, guardWidth: 0.30, hasRingGuards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.68, guardWidth: 0.24, hasRingGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunfire Cleaver Staff', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.56, guardWidth: 0.28, hasRingGuards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_greatsword', 'aegis_kite_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.48, 0.80, 0.64);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const hasRingGuards = options.hasRingGuards !== undefined ? Boolean(options.hasRingGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRingGuards, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8A96A6', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', guard: '#6A5488', core: '#242834', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2B303A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShaft: 0.020 * S,
        rGrip: 0.026 * S,
        rCollar: 0.036 * S,
        rRivet: 0.009 * S,
        rGem: 0.034 * S,
        hubY: -0.095 * S,
        hubW: 0.068 * S,
        hubH: 0.088 * S,
        hubD: 0.092 * S,
        offhandY: -0.195 * S,
        topGripY0: -0.045 * S,
        topGripY1: 0.175 * S,
        botGripY0: -0.365 * S,
        botGripY1: -0.145 * S,
        topGuardY: 0.225 * S,
        botGuardY: -0.415 * S,
        guardW: guardWidth * S,
        guardThickX: 0.062 * S,
        ricThickX: 0.054 * S,
        ricH: 0.096 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.122 * S,
        bladeWShoulder: 0.148 * S,
        bladeThickX: 0.044 * S,
        topBladeBaseY: 0.305 * S,
        botBladeBaseY: -0.495 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Layer 1: Continuous reinforced steel core shaft
    const shaftGeo = makeLatheProfile([
        [0, L.botGuardY - 0.04 * S],
        [L.rShaft * 1.35, L.botGuardY - 0.03 * S],
        [L.rShaft, L.botGuardY + 0.02 * S],
        [L.rShaft, L.topGuardY - 0.02 * S],
        [L.rShaft * 1.35, L.topGuardY + 0.03 * S],
        [0, L.topGuardY + 0.04 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('twinblade_core_shaft', shaftGeo, matCore)));
    shaftGeo.dispose();

    // Layer 4: Upper & lower ergonomic wrapped grips (primary grip centered at [0,0,0], offhand at L.offhandY)
    const gripZones = [
        { tag: 'upper', y0: L.topGripY0, y1: L.topGripY1 },
        { tag: 'lower', y0: L.botGripY0, y1: L.botGripY1 }
    ];
    for (const gz of gripZones) {
        const yMid = (gz.y0 + gz.y1) * 0.5;
        const gripGeo = makeLatheProfile([
            [0, gz.y0],
            [L.rGrip * 1.08, gz.y0 + 0.012 * S],
            [L.rGrip * 0.94, gz.y0 + 0.045 * S],
            [L.rGrip * 1.06, yMid],
            [L.rGrip * 0.94, gz.y1 - 0.045 * S],
            [L.rGrip * 1.08, gz.y1 - 0.012 * S],
            [0, gz.y1]
        ], 14);
        animGroup.add(markNamedPart(makeMesh(`twinblade_grip_${gz.tag}`, gripGeo, matGrip)));
        gripGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => L.rGrip * (0.97 + 0.07 * Math.sin(t * Math.PI)),
            gz.y0 + 0.014 * S,
            gz.y1 - 0.014 * S,
            { turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
        );
        animGroup.add(makeMesh(`twinblade_wrap_${gz.tag}`, wrapGeo, matGrip));
        wrapGeo.dispose();

        for (const [ci, cy] of [gz.y0, gz.y1].entries()) {
            const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, cy - 0.012 * S],
                [L.rCollar * 0.92, cy - 0.010 * S],
                [L.rCollar, cy],
                [L.rCollar * 0.92, cy + 0.010 * S],
                [0, cy + 0.012 * S]
            ], 12));
            animGroup.add(makeMesh(`grip_ferrule_${gz.tag}_${ci}`, ferGeo, matGuard));
            ferGeo.dispose();
        }
    }

    // Layer 5A: Central coupling hub, spinning core_pivot energy crystal & dual-side crest decals
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.012 * S, 2, 2.5));
    const hubMesh = markNamedPart(makeMesh('twinblade_center_hub', hubGeo, matCore));
    hubMesh.position.set(0, L.hubY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const hubBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW * 0.62, L.hubH * 1.14, L.hubD * 0.56, 0.010 * S, 2, 2.5));
    const hubBezel = makeMesh('twinblade_hub_collar_frame', hubBezelGeo, matGuard);
    hubBezel.position.set(0, L.hubY, 0);
    animGroup.add(hubBezel);
    hubBezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_twinblade_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.34, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.34 });

    mountSurfaceDecal('twinblade_hub_crest_l', hubMesh, crestMat, [0.052 * S, 0.052 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('twinblade_hub_crest_r', hubMesh, crestMat, [0.052 * S, 0.052 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hubY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemTop = makeMesh('twinblade_core_gem_f', gemGeo, matGem, false);
    gemTop.position.set(0, 0, L.hubD * 0.42);
    corePivot.add(gemTop);
    const gemBot = makeMesh('twinblade_core_gem_b', gemGeo, matGem, false);
    gemBot.position.set(0, 0, -L.hubD * 0.42);
    corePivot.add(gemBot);
    gemGeo.dispose();

    // Layer 2 & 3: Dual C2-symmetric swept crossguards, ricasso blocks, recessed cheek vents & faceted hero blades
    const hw = L.guardW * 0.5;
    const guardPts = [
        [-hw * 0.92, -0.030 * S],
        [-hw * 0.45, -0.044 * S],
        [0, -0.036 * S],
        [hw * 0.52, -0.018 * S],
        [hw, 0.042 * S],
        [hw * 0.78, 0.068 * S],
        [hw * 0.28, 0.034 * S],
        [0, 0.054 * S],
        [-hw * 0.32, 0.030 * S],
        [-hw * 0.78, 0.006 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const ricGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricThickX, L.ricH, L.bladeWBase * 1.10, 0.012 * S, 2, 2.5));
    const ventGeoPosX = makeRecessedPanel(0.014 * S, 0.056 * S, 0.072 * S, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' });
    const ventGeoNegX = makeRecessedPanel(0.014 * S, 0.056 * S, 0.072 * S, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const ends = [
        { tag: 'upper', dirY: 1, guardY: L.topGuardY, bladeBaseY: L.topBladeBaseY, gripEdgeY: L.topGripY1 - 0.03 * S },
        { tag: 'lower', dirY: -1, guardY: L.botGuardY, bladeBaseY: L.botBladeBaseY, gripEdgeY: L.botGripY0 + 0.03 * S }
    ];
    let topTipY = L.topBladeBaseY + L.bladeLen;
    let botTipY = L.botBladeBaseY - L.bladeLen;

    for (const end of ends) {
        const gMesh = markNamedPart(makeMesh(`twinblade_guard_${end.tag}`, guardGeo, matGuard));
        gMesh.position.set(0, end.guardY, 0);
        if (end.dirY < 0) gMesh.rotation.x = Math.PI;
        animGroup.add(gMesh);

        const ricY = end.guardY + end.dirY * 0.056 * S;
        const ricMesh = markNamedPart(makeMesh(`twinblade_ricasso_${end.tag}`, ricGeo, matCore));
        ricMesh.position.set(0, ricY, 0);
        animGroup.add(ricMesh);

        const ventL = makeMesh(`ricasso_vent_${end.tag}_l`, ventGeoPosX, matGuard);
        ventL.position.set(L.ricThickX * 0.5 + 0.002 * S, ricY, 0);
        animGroup.add(ventL);
        const ventR = makeMesh(`ricasso_vent_${end.tag}_r`, ventGeoNegX, matGuard);
        ventR.position.set(-(L.ricThickX * 0.5 + 0.002 * S), ricY, 0);
        animGroup.add(ventR);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`guard_rivet_${end.tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
                riv.position.set(sx * (L.guardThickX * 0.50), end.guardY + end.dirY * 0.006 * S, sz * (hw * 0.44));
                animGroup.add(riv);
            }
        }

        if (hasRingGuards) {
            const zDir = end.dirY;
            const ringPts = [
                [0, end.guardY + end.dirY * 0.036 * S, zDir * (hw * 0.84)],
                [0, end.guardY + end.dirY * 0.004 * S, zDir * (hw * 1.12)],
                [0, end.guardY - end.dirY * 0.048 * S, zDir * (hw * 0.92)],
                [0, end.gripEdgeY, zDir * (L.rCollar * 0.72)]
            ];
            const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, [0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8, {
                profile: 'd_trim', aspect: 0.78, capEnds: true
            }));
            animGroup.add(markNamedPart(makeMesh(`twinblade_knuckle_arch_${end.tag}`, archGeo, matGuard)));
            archGeo.dispose();

            const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.5));
            const tipCap = makeMesh(`guard_wing_cap_${end.tag}`, tipCapGeo, matCore);
            tipCap.position.set(0, end.guardY + end.dirY * 0.044 * S, zDir * (hw * 0.94));
            animGroup.add(tipCap);
            tipCapGeo.dispose();

            makeStrutBetween(
                `guard_brace_${end.tag}`,
                [0, end.guardY - end.dirY * 0.018 * S, zDir * (hw * 0.52)],
                [0, end.guardY - end.dirY * 0.046 * S, zDir * (hw * 0.86)],
                0.008 * S, matCore, { embed: 0.014 * S, parent: animGroup }
            );
        }

        const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
            scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
            thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore,
            name: `twin_blade_${end.tag}`
        });
        bladeRes.group.position.set(0, end.bladeBaseY, 0);
        if (end.dirY < 0) {
            bladeRes.group.rotation.x = Math.PI;
            botTipY = end.bladeBaseY - bladeRes.tipY;
        } else {
            topTipY = end.bladeBaseY + bladeRes.tipY;
        }
        animGroup.add(markNamedPart(bladeRes.group));
    }

    guardGeo.dispose();
    ricGeo.dispose();
    ventGeoPosX.dispose();
    ventGeoNegX.dispose();
    rivetGeo.dispose();

    // Layer 5B: Asymmetric side ring & skinned ribbon tassel anchored to central hub (-Z flank)
    const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const hubRing = makeMesh('twinblade_tassel_ring', ringGeo, matGuard);
    hubRing.position.set(0, L.hubY - 0.022 * S, -(L.hubD * 0.50 + 0.008 * S));
    hubRing.rotation.y = Math.PI * 0.5;
    animGroup.add(hubRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.hubY - 0.032 * S, -(L.hubD * 0.50 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('twinblade_tassel', [
        [0, 0, 0],
        [0.008 * S, -0.068 * S, -0.016 * S],
        [0.014 * S, -0.142 * S, -0.028 * S]
    ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, topTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('tip_fx_lower', animGroup, [0, botTipY, 0], [Math.PI, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_twinblade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}