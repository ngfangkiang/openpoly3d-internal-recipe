// Asset: tactical_combat_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi clip-point combat knife with knurled grip, sawback spine, fuller, tritium core, and skinned paracord lanyard.

export const meta = {
    id: 'tactical_combat_knife',
    name: 'Tactical Combat Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tactical_utility', 'night_sight'],
    sceneTags: ['weapon', 'knife', 'combat', 'dagger', 'tactical', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'parkerized', options: ['parkerized', 'desert_tan', 'titanium_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.13, min: 0.10, max: 0.17, step: 0.01 },
        hasParacordLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parkerized Ops Knife', values: { finish: 'parkerized', accentColor: '', bladeLength: 0.30, guardWidth: 0.13, hasParacordLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Boot Dagger', values: { finish: 'desert_tan', accentColor: '', bladeLength: 0.24, guardWidth: 0.10, hasParacordLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Bowie Kukri', values: { finish: 'titanium_ops', accentColor: '', bladeLength: 0.38, guardWidth: 0.17, hasParacordLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Tritium', values: { finish: 'parkerized', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.13, hasParacordLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Field Blade', values: { finish: 'desert_tan', accentColor: '#FF9E2C', bladeLength: 0.28, guardWidth: 0.16, hasParacordLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'tactical_ammo_crate', 'military_combat_helmet', 'tactical_medkit_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['parkerized', 'desert_tan', 'titanium_ops'], 'parkerized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.10, 0.17, 0.13);
    const hasParacordLanyard = options.hasParacordLanyard !== undefined ? Boolean(options.hasParacordLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, hasParacordLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        parkerized: { blade: '#48505B', edge: '#C4D0DC', guard: '#363C45', tang: '#2A2F37', grip: '#3B4A38', scale: '#4E5D49', cord: '#6C5840', glow: '#39FF88' },
        desert_tan: { blade: '#6C6458', edge: '#D0D6DC', guard: '#4C463E', tang: '#322E29', grip: '#B59B72', scale: '#9A805A', cord: '#5A3A22', glow: '#FF9E2C' },
        titanium_ops: { blade: '#8D9AA8', edge: '#DCE6F0', guard: '#44505E', tang: '#262C34', grip: '#2F3640', scale: '#3E4856', cord: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.parkerized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.022 * S,
        rPommel: 0.028 * S,
        rScrew: 0.0055 * S,
        rRivet: 0.0065 * S,
        guardW: guardWidth * S,
        guardH: 0.042 * S,
        guardThickX: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeW: 0.072 * S,
        bladeThickX: 0.020 * S,
        lanyardLen: 0.125 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: pal.blade, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset });
    const matEdge = makeMat('mat_knife_edge', 'metal_hardware', { color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', { color: pal.guard, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matTang = makeMat('mat_knife_tang', 'metal_hardware', { color: pal.tang, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.78 });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip' });
    const matScale = makeMat('mat_knife_scale', 'primary_surface', { color: pal.scale, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matCord = makeMat('mat_knife_cord', 'cloth_accent', { color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTritium = makeMat('mat_knife_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.parkerized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_edge) matByName.mat_knife_edge.color.set(p.edge);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_tang) matByName.mat_knife_tang.color.set(p.tang);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_scale) matByName.mat_knife_scale.color.set(p.scale);
        if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
        if (matByName.mat_knife_tritium) {
            matByName.mat_knife_tritium.color.set(g);
            setDayEmissive(matByName.mat_knife_tritium, g, 0.28);
            setNightEmissive(matByName.mat_knife_tritium, g, 1.55);
        }
    });

    // Layer 4: Sculpted ergonomic knurled grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matTritium }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'knife_grip_core'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1: Full-tang inner spine bar & contoured G10 side grip scales
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 1.05, L.gripLen * 1.12, L.rGrip * 2.25, 0.005 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('knife_full_tang', tangGeo, matTang));
    tangMesh.position.set(0, 0, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.gripLen * 0.84, L.rGrip * 2.02, 0.006 * S, 2, 2.45));
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 6);
    screwGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const g10 = markNamedPart(makeMesh(`knife_grip_scale_${sideTag}`, scaleGeo, matScale));
        g10.position.set(sx * (L.rGrip * 0.78), 0, 0);
        animGroup.add(g10);
        for (const [idx, sy] of [-0.042 * S, 0.042 * S].entries()) {
            const scr = makeMesh(`knife_scale_screw_${sideTag}_${idx}`, screwGeo, matEdge);
            scr.position.set(sx * (L.rGrip * 1.12), sy, 0);
            animGroup.add(scr);
        }
    }
    scaleGeo.dispose();
    screwGeo.dispose();

    // Tactical pommel cap + glass-breaker striker
    const pommelTopY = gripRes.pommelBottomY + 0.014 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S],
        [L.rPommel * 0.56, -0.028 * S],
        [L.rPommel * 0.92, -0.018 * S],
        [L.rPommel * 1.05, -0.004 * S],
        [L.rPommel * 0.88, 0.010 * S],
        [0, 0.010 * S]
    ], 12, [0.85, 1.0, 1.15]));
    const pommelCap = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matGuard));
    pommelCap.position.set(0, pommelTopY, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const strikerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const striker = markNamedPart(makeMesh('knife_glass_breaker', strikerGeo, matTang));
    striker.scale.set(0.85, 1.35, 0.95);
    striker.position.set(0, pommelTopY - 0.030 * S, 0);
    animGroup.add(striker);
    strikerGeo.dispose();

    // Layer 3: Asymmetric tactical crossguard (finger quillon +Z, thumb ramp -Z)
    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.82, -0.012 * S],
        [0, -0.022 * S],
        [hw * 0.72, -0.020 * S],
        [hw, -0.032 * S],
        [hw * 0.96, 0.008 * S],
        [hw * 0.44, 0.018 * S],
        [0, 0.024 * S],
        [-hw * 0.42, 0.022 * S],
        [-hw * 0.92, 0.036 * S],
        [-hw, 0.010 * S]
    ], L.guardThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('knife_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.008 * S, 0.008 * S, 0.0025 * S, 2, 2.3));
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`guard_thumb_rib_${i}`, jimpGeo, matTang);
        rib.position.set(0, guardY + (0.022 + i * 0.005) * S, -(hw * (0.48 + i * 0.14)));
        animGroup.add(rib);
    }
    jimpGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + (sz > 0 ? -0.003 : 0.008) * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Ricasso bolster & 256px tactical unit marking decal
    const ricassoY = guardY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.55, 0.052 * S, L.bladeW * 0.98, 0.007 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('knife_ricasso_bolster', ricassoGeo, matTang));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_knife_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.edge;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 28, w - 48, 12);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.54, w - 40);
        ctx2d.fillStyle = pal.edge;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('OPS-04', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('knife_ricasso_marking', ricasso, specDecalMat, [0.042 * S, 0.034 * S], { face: '+x', surfaceOffset: 0.004 * S, parent: animGroup });

    // Layer 5: Tritium locator energy core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tritGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('knife_tritium_core', tritGeo, matTritium, false));
    tritGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matEdge);
        bez.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, 0);
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    // Layer 2: Chunky clip-point Bowie combat blade (+Y tip, +Z cutting belly, -Z sawback spine)
    const bladeBaseY = ricassoY + 0.014 * S;
    const bw = L.bladeW * 0.5;
    const bLen = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.84, 0],
        [bw * 0.78, 0],
        [bw * 0.94, bLen * 0.14],
        [bw * 1.02, bLen * 0.56],
        [bw * 0.68, bLen * 0.82],
        [bw * 0.10, bLen],
        [-bw * 0.24, bLen * 0.90],
        [-bw * 0.76, bLen * 0.66],
        [-bw * 0.86, bLen * 0.12]
    ], L.bladeThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Gleaming ground cutting edge bevel protruding cleanly on +Z belly
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bw * 0.68, bLen * 0.10],
        [bw * 1.06, bLen * 0.14],
        [bw * 1.15, bLen * 0.57],
        [bw * 0.80, bLen * 0.84],
        [bw * 0.15, bLen * 1.015],
        [-bw * 0.14, bLen * 0.94],
        [bw * 0.42, bLen * 0.78],
        [bw * 0.74, bLen * 0.54]
    ], L.bladeThickX * 0.52, 0.0035 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('knife_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    // Recessed dual-side blood-groove fullers (+X and -X)
    const fullerH = bLen * 0.46;
    const fullerZ = L.bladeW * 0.24;
    for (const sx of [-1, 1]) {
        const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.010 * S, fullerH, fullerZ, 0.004 * S, 0.004 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: false
        }), 0.10);
        const fuller = markNamedPart(makeMesh(`knife_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, matTang));
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), bladeBaseY + bLen * 0.36, -bw * 0.18);
        animGroup.add(fuller);
        fGeo.dispose();
    }

    // Sawback spine serration teeth along -Z spine
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.011 * S, -0.007 * S],
        [0.006 * S, -0.008 * S],
        [0.006 * S, 0.008 * S],
        [-0.009 * S, 0.003 * S]
    ], L.bladeThickX * 0.78, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 5; i++) {
        const ty = bladeBaseY + bLen * (0.20 + i * 0.095);
        const tooth = makeMesh(`knife_sawback_tooth_${i}`, toothGeo, matEdge);
        tooth.position.set(0, ty, -bw * 0.82);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Optional skinned paracord lanyard + tactical toggle bead
    if (hasParacordLanyard) {
        const dRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12);
        const dRing = markNamedPart(makeMesh('knife_lanyard_ring', dRingGeo, matGuard));
        dRing.position.set(0, pommelTopY - 0.036 * S, -0.004 * S);
        animGroup.add(dRing);
        dRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTopY - 0.042 * S, -0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const cordRig = makeSkinnedTube('knife_paracord_lanyard', [
            [0, 0, 0],
            [0.006 * S, -L.lanyardLen * 0.48, -0.008 * S],
            [0.012 * S, -L.lanyardLen, -0.012 * S]
        ], [0.0085 * S, 0.0105 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', radialSeg: 8
        });
        for (const b of cordRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.020 * S, 6)));
        const bead = markNamedPart(makeMesh('knife_lanyard_bead', beadGeo, matGuard));
        bead.position.set(0, -0.018 * S, 0);
        cordRig.bones[1].add(bead);
        beadGeo.dispose();
    }

    // Standard handheld weapon sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen * 1.015, bw * 0.14], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}