// Asset: shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
export const meta = {
    id: 'shovel',
    name: 'Artisan Steel Spade Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'digging_tool'],
    sceneTags: ['tool', 'shovel', 'spade', 'mining', 'farming', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_steel', options: ['classic_steel', 'gilded_dwarf', 'ranger_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasDHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Steel Spade', values: { finish: 'classic_steel', accentColor: '', shaftLength: 0.78, bladeWidth: 0.28, hasDHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trench Spade', values: { finish: 'ranger_iron', accentColor: '', shaftLength: 0.58, bladeWidth: 0.22, hasDHandle: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Delver Spade', values: { finish: 'gilded_dwarf', accentColor: '', shaftLength: 0.98, bladeWidth: 0.36, hasDHandle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Core Miner Spade', values: { finish: 'gilded_dwarf', accentColor: '#FF9E2C', shaftLength: 0.82, bladeWidth: 0.30, hasDHandle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Pommel Scoop', values: { finish: 'classic_steel', accentColor: '#00E5FF', shaftLength: 0.72, bladeWidth: 0.34, hasDHandle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mining_pickaxe', 'dwarf_miner_lantern', 'wooden_wheelbarrow', 'ore_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_steel', 'gilded_dwarf', 'ranger_iron'], 'classic_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.98, 0.78);
    const bladeWidth = clamp(options.bladeWidth, 0.22, 0.36, 0.28);
    const hasDHandle = options.hasDHandle !== undefined ? Boolean(options.hasDHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, hasDHandle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_dwarf' ? 'legendary' : (finish === 'ranger_iron' ? 'rare' : 'epic')
    });

    const PALETTES = {
        classic_steel: { blade: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        gilded_dwarf: { blade: '#CFD9E4', iron: '#343A44', brass: '#E0AE52', wood: '#7D512C', leather: '#4B2E1B', cloth: '#2F6FD6', glow: '#FF8C1A' },
        ranger_iron: { blade: '#8E99A6', iron: '#2B3038', brass: '#A98A54', wood: '#6E4726', leather: '#3F2B1D', cloth: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.classic_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBotY = -0.20 * S;
    const shaftTopY = (shaftLength - 0.20) * S;
    const bladeBaseY = shaftTopY + 0.045 * S;
    const bladeLen = (0.34 + (bladeWidth - 0.28) * 0.45) * S;
    const bladeTipY = bladeBaseY + bladeLen;

    const L = strictLayout({
        S,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        rNeck: 0.032 * S,
        rCrossbar: 0.023 * S,
        shaftBotY,
        shaftTopY,
        offhandY: shaftTopY - 0.22 * S,
        neckBaseY: shaftTopY - 0.085 * S,
        bladeBaseY,
        bladeLen,
        bladeW: bladeWidth * S,
        bladeTipY,
        bladeTipZ: 0.036 * S,
        dHalfW: 0.082 * S,
        dDropH: 0.145 * S,
        hasDHandle
    });

    const matBlade = makeMat('mat_shv_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_shv_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_shv_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_shv_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_shv_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_shv_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shv_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shv_blade) matByName.mat_shv_blade.color.set(p.blade);
        if (matByName.mat_shv_iron) matByName.mat_shv_iron.color.set(p.iron);
        if (matByName.mat_shv_brass) matByName.mat_shv_brass.color.set(p.brass);
        if (matByName.mat_shv_wood) matByName.mat_shv_wood.color.set(p.wood);
        if (matByName.mat_shv_leather) matByName.mat_shv_leather.color.set(p.leather);
        if (matByName.mat_shv_cloth) matByName.mat_shv_cloth.color.set(p.cloth);
        if (matByName.mat_shv_gem) {
            matByName.mat_shv_gem.color.set(g);
            setDayEmissive(matByName.mat_shv_gem, g, 0.30);
            setNightEmissive(matByName.mat_shv_gem, g, 1.45);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    // 1. Primary wooden shaft (ergonomic lathe with slight palm swell at y = 0)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.96, L.shaftBotY],
        [L.rShaft * 1.02, L.shaftBotY + 0.04 * S],
        [L.rGrip * 1.04, -0.04 * S],
        [L.rGrip * 1.06, 0.0],
        [L.rGrip * 1.02, 0.07 * S],
        [L.rShaft * 0.95, L.offhandY - 0.06 * S],
        [L.rShaft * 1.00, L.offhandY + 0.04 * S],
        [L.rShaft * 1.05, L.neckBaseY],
        [L.rShaft * 0.98, L.shaftTopY],
        [0, L.shaftTopY]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('shovel_wood_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Primary grip spiral leather wrap centered at [0, 0, 0]
    const primaryWrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.05, -0.095 * S, 0.095 * S, {
        turns: 5.5, samples: 44, thickness: 0.007 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shovel_grip_wrap', primaryWrapGeo, matLeather)));
    primaryWrapGeo.dispose();

    // Brass grip ferrule collars
    for (const [tag, yPos] of [['bot', -0.105 * S], ['top', 0.105 * S]]) {
        const collarGeo = makeLatheProfile([
            [0, yPos - 0.014 * S],
            [L.rGrip * 1.08, yPos - 0.014 * S],
            [L.rGrip * 1.24, yPos - 0.006 * S],
            [L.rGrip * 1.24, yPos + 0.006 * S],
            [L.rGrip * 1.08, yPos + 0.014 * S],
            [0, yPos + 0.014 * S]
        ], 14);
        animGroup.add(makeMesh(`grip_collar_${tag}`, collarGeo, matBrass));
        collarGeo.dispose();
    }

    // Offhand secondary leather wrap & cloth band for two-handed leverage
    const offWrapGeo = wrapRibbonOnSurface(() => L.rShaft * 1.02, L.offhandY - 0.065 * S, L.offhandY + 0.065 * S, {
        turns: 3.5, samples: 32, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shovel_offhand_wrap', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    const clothBandGeo = makeLatheProfile([
        [0, L.offhandY + 0.062 * S],
        [L.rShaft * 1.16, L.offhandY + 0.062 * S],
        [L.rShaft * 1.22, L.offhandY + 0.075 * S],
        [L.rShaft * 1.16, L.offhandY + 0.088 * S],
        [0, L.offhandY + 0.088 * S]
    ], 14);
    animGroup.add(makeMesh('shovel_cloth_band', clothBandGeo, matCloth));
    clothBandGeo.dispose();

    // Asymmetric copper/brass claim tag strapped to +X of upper grip collar
    const tagMesh = makeMesh('shovel_claim_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.024 * S, 0.004 * S, 2, 2.4)), matBrass);
    tagMesh.position.set(L.rShaft * 1.30, L.offhandY + 0.064 * S, 0.006 * S);
    tagMesh.rotation.set(0.06, 0.12, -0.22 + (rand() - 0.5) * 0.05);
    animGroup.add(tagMesh);

    // 2. Bottom handle assembly (D-Handle OR Sculpted Pommel)
    let tasselAnchor = [0, L.shaftBotY - 0.055 * S, 0];
    if (L.hasDHandle) {
        const yokeY = L.shaftBotY - 0.018 * S;
        const yokeGeo = makeLatheProfile([
            [0, yokeY - 0.026 * S],
            [L.rShaft * 1.28, yokeY - 0.026 * S],
            [L.rShaft * 1.36, yokeY],
            [L.rShaft * 1.24, yokeY + 0.048 * S],
            [L.rShaft * 1.12, yokeY + 0.056 * S],
            [0, yokeY + 0.056 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('dhandle_yoke_sleeve', yokeGeo, matIron)));
        yokeGeo.dispose();

        const crossY = yokeY - L.dDropH;
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const armGeo = makeTaperedTube([
                [sx * 0.018 * S, yokeY - 0.012 * S, 0],
                [sx * (L.dHalfW * 0.72), yokeY - 0.034 * S, 0],
                [sx * (L.dHalfW * 1.04), yokeY - L.dDropH * 0.52, 0],
                [sx * L.dHalfW, crossY, 0]
            ], [0.015 * S, 0.016 * S, 0.015 * S, 0.017 * S], 16, 10, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 0, 1] });
            animGroup.add(markNamedPart(makeMesh(`dhandle_arm_${side}`, armGeo, matIron)));
            armGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, -0.018 * S], [0.022 * S, -0.018 * S], [0.025 * S, 0], [0.018 * S, 0.014 * S], [0, 0.016 * S]
            ], 12);
            const capMesh = makeMesh(`dhandle_endcap_${side}`, capGeo, matBrass);
            capMesh.position.set(sx * (L.dHalfW + 0.008 * S), crossY, 0);
            capMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(capMesh);
            capGeo.dispose();

            const rivF = makeMesh(`dhandle_rivet_${side}_f`, rivetGeo, matBrass);
            rivF.position.set(sx * L.dHalfW * 0.94, yokeY - L.dDropH * 0.62, 0.012 * S);
            animGroup.add(rivF);
            const rivB = makeMesh(`dhandle_rivet_${side}_b`, rivetGeo, matBrass);
            rivB.position.set(sx * L.dHalfW * 0.94, yokeY - L.dDropH * 0.62, -0.012 * S);
            animGroup.add(rivB);
        }

        const crossGeo = makeLatheProfile([
            [0, -L.dHalfW],
            [L.rCrossbar * 0.92, -L.dHalfW],
            [L.rCrossbar * 1.12, -L.dHalfW * 0.45],
            [L.rCrossbar * 1.18, 0],
            [L.rCrossbar * 1.12, L.dHalfW * 0.45],
            [L.rCrossbar * 0.92, L.dHalfW],
            [0, L.dHalfW]
        ], 14);
        const crossMesh = markNamedPart(makeMesh('dhandle_wood_crossbar', crossGeo, matWood));
        crossMesh.position.set(0, crossY, 0);
        crossMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(crossMesh);
        crossGeo.dispose();

        const loopRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const loopRing = makeMesh('dhandle_lanyard_ring', loopRingGeo, matBrass);
        loopRing.position.set(L.dHalfW + 0.018 * S, crossY - 0.012 * S, 0);
        animGroup.add(loopRing);
        loopRingGeo.dispose();
        tasselAnchor = [L.dHalfW + 0.020 * S, crossY - 0.020 * S, 0];
    } else {
        const pomGeo = makeLatheProfile([
            [0, L.shaftBotY - 0.068 * S],
            [L.rShaft * 0.85, L.shaftBotY - 0.062 * S],
            [L.rShaft * 1.52, L.shaftBotY - 0.036 * S],
            [L.rShaft * 1.48, L.shaftBotY - 0.012 * S],
            [L.rShaft * 1.16, L.shaftBotY + 0.018 * S],
            [L.rShaft * 1.08, L.shaftBotY + 0.034 * S],
            [0, L.shaftBotY + 0.034 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('shovel_pommel_cap', pomGeo, matBrass)));
        pomGeo.dispose();

        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pomRing = makeMesh('shovel_pommel_ring', pomRingGeo, matIron);
        pomRing.position.set(0, L.shaftBotY - 0.076 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();
        tasselAnchor = [0, L.shaftBotY - 0.084 * S, 0];
    }

    // Skinned leather/cloth lanyard tassel
    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, tasselAnchor, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('shovel_lanyard_tassel', [
        [0, 0, 0],
        [0.010 * S, -0.058 * S, -0.008 * S],
        [0.016 * S, -0.125 * S, -0.014 * S]
    ], [0.013 * S, 0.018 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Forged steel socket collar, front/back riveted tang straps, and energy beacon core
    const socketGeo = makeLatheProfile([
        [0, L.neckBaseY - 0.015 * S],
        [L.rShaft * 1.15, L.neckBaseY - 0.015 * S],
        [L.rNeck * 1.06, L.neckBaseY + 0.025 * S],
        [L.rNeck * 1.14, L.shaftTopY - 0.010 * S],
        [L.rNeck * 1.34, L.bladeBaseY - 0.010 * S],
        [L.rNeck * 1.44, L.bladeBaseY + 0.028 * S],
        [0, L.bladeBaseY + 0.032 * S]
    ], 16);
    const socketMesh = markNamedPart(makeMesh('shovel_forged_socket', socketGeo, matIron));
    animGroup.add(socketMesh);
    socketGeo.dispose();

    // Front (+Z) and Back (-Z) riveted tang straps
    const strapH = 0.135 * S;
    const strapW = 0.034 * S;
    for (const sz of [-1, 1]) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, strapH, 0.014 * S, 0.004 * S, 2, 2.5));
        const strap = makeMesh(`socket_tang_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
        strap.position.set(0, L.neckBaseY - 0.035 * S, sz * (L.rShaft * 1.05));
        animGroup.add(strap);
        strapGeo.dispose();

        for (const [idx, dy] of [[-0.038 * S], [0.016 * S]].map((v, i) => [i, v[0]])) {
            const riv = makeMesh(`tang_rivet_${sz > 0 ? 'f' : 'b'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(0, L.neckBaseY - 0.035 * S + dy, sz * (L.rShaft * 1.05 + 0.008 * S));
            animGroup.add(riv);
        }
    }

    // Socket collar brass reinforcing ring
    const neckRingGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.032 * S],
        [L.rNeck * 1.24, L.shaftTopY - 0.032 * S],
        [L.rNeck * 1.32, L.shaftTopY - 0.020 * S],
        [L.rNeck * 1.24, L.shaftTopY - 0.008 * S],
        [0, L.shaftTopY - 0.008 * S]
    ], 16);
    animGroup.add(makeMesh('socket_brass_ring', neckRingGeo, matBrass));
    neckRingGeo.dispose();

    // Octagonal brass bezel & faceted core crystal on +Z socket collar
    const bezelY = L.bladeBaseY - 0.006 * S;
    const bezelZ = L.rNeck * 1.22;
    const bz = 0.028 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bz * 0.45, -bz], [bz * 0.45, -bz], [bz, -bz * 0.45], [bz, bz * 0.45],
        [bz * 0.45, bz], [-bz * 0.45, bz], [-bz, bz * 0.45], [-bz, -bz * 0.45]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const bezelMesh = markNamedPart(makeMesh('socket_core_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, bezelY, bezelZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bezelY, bezelZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('shovel_beacon_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Sculpted Concave Steel Spade Blade (watertight loft with curved dish & chisel tip)
    const makeScoopProfile = (halfW, dishDepth, thick) => {
        const pts = [];
        const cols = 7;
        for (let i = 0; i <= cols; i++) {
            const u = -1 + (2 * i) / cols;
            const x = u * halfW;
            const dish = dishDepth * (u * u - 0.65);
            pts.push([x, dish + thick * 0.48]);
        }
        for (let i = cols; i >= 0; i--) {
            const u = -1 + (2 * i) / cols;
            const x = u * halfW;
            const dish = dishDepth * (u * u - 0.65);
            const spineBump = thick * 0.42 * Math.max(0, 1 - u * u * 3.2);
            pts.push([x, dish - thick * 0.52 - spineBump]);
        }
        return pts;
    };

    const halfBW = L.bladeW * 0.5;
    const bladeStations = [
        { t: 0.00, profile: makeScoopProfile(halfBW * 0.94, 0.022 * S, 0.024 * S) },
        { t: 0.18, profile: makeScoopProfile(halfBW * 1.00, 0.032 * S, 0.022 * S) },
        { t: 0.52, profile: makeScoopProfile(halfBW * 0.92, 0.028 * S, 0.020 * S) },
        { t: 0.80, profile: makeScoopProfile(halfBW * 0.56, 0.015 * S, 0.017 * S) },
        { t: 0.94, profile: makeScoopProfile(halfBW * 0.24, 0.006 * S, 0.014 * S) },
        { t: 1.00, profile: makeScoopProfile(halfBW * 0.09, 0.002 * S, 0.011 * S) }
    ];
    const bladePath = [
        [0, L.bladeBaseY, 0.002 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.22, 0.010 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.55, 0.020 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.82, 0.030 * S],
        [0, L.bladeTipY, L.bladeTipZ]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('shovel_steel_blade', bladeGeo, matBlade));
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Rolled steel foot treads (left & right shoulder step pads with grip ribs)
    const treadW = halfBW * 0.68;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const treadX = sx * (L.rNeck * 1.15 + treadW * 0.48);
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.5));
        const treadMesh = markNamedPart(makeMesh(`shovel_foot_tread_${side}`, treadGeo, matIron));
        treadMesh.position.set(treadX, L.bladeBaseY + 0.010 * S, 0.006 * S);
        animGroup.add(treadMesh);
        treadGeo.dispose();

        for (const rIdx of [-1, 0, 1]) {
            const rib = makeMesh(`tread_rib_${side}_${rIdx + 1}`, makeRoundedBox(0.010 * S, 0.008 * S, 0.030 * S, 0.003 * S, 1, 2.2), matBrass);
            rib.position.set(treadX + rIdx * (treadW * 0.24), L.bladeBaseY - 0.005 * S, 0.006 * S);
            animGroup.add(rib);
        }

        // Back (-Z) angled shoulder gusset struts for back_34 mechanical detail
        makeStrutBetween(
            `blade_gusset_${side}`,
            [sx * 0.018 * S, L.bladeBaseY - 0.018 * S, -L.rNeck * 0.72],
            [sx * (halfBW * 0.68), L.bladeBaseY + L.bladeLen * 0.20, -0.010 * S],
            [0.011 * S, 0.008 * S],
            matIron,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Back (-Z) central spine frog & forged spine rib
    const spineRibGeo = makeTaperedTube([
        [0, L.bladeBaseY - 0.010 * S, -0.024 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.25, -0.014 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.56, 0.002 * S]
    ], [0.026 * S, 0.018 * S, 0.008 * S], 12, 10, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, -1] });
    animGroup.add(markNamedPart(makeMesh('blade_back_spine_frog', spineRibGeo, matIron)));
    spineRibGeo.dispose();

    // Front (+Z) upper blade decorative brass badge mount + circular foundry emblem decal
    const stampDiskGeo = makeLatheProfile([
        [0, -0.005 * S], [0.032 * S, -0.005 * S], [0.034 * S, 0], [0.028 * S, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const stampDisk = markNamedPart(makeMesh('blade_foundry_medallion', stampDiskGeo, matBrass));
    stampDisk.position.set(0, L.bladeBaseY + L.bladeLen * 0.22, 0.006 * S);
    stampDisk.rotation.x = Math.PI * 0.5;
    animGroup.add(stampDisk);
    stampDiskGeo.dispose();

    const stampDecalMat = makeCanvasDecal('mat_shv_stamp_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.56);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.24, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FORGE', w * 0.5, h * 0.55, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('blade_foundry_crest', stampDisk, stampDecalMat, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side rivets along upper blade shoulder seam
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`blade_shoulder_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(sx * (halfBW * 0.42), L.bladeBaseY + 0.048 * S, 0.015 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 5. Standard Hardware Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY, L.bladeTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}