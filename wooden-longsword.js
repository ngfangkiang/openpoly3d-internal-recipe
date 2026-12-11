// Asset: wooden_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_longsword',
    name: 'Wooden Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'wooden', 'training', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'ash', 'ironwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        reinforcement: { type: 'select', group: 'structure', default: 'iron_banded', options: ['carved_wood', 'leather_bound', 'iron_banded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Squire Oak Longsword', values: { woodFinish: 'oak', accentColor: '', bladeLength: 0.86, guardWidth: 0.30, reinforcement: 'iron_banded', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Practice Blade', values: { woodFinish: 'ash', accentColor: '', bladeLength: 0.68, guardWidth: 0.24, reinforcement: 'carved_wood', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ironwood Bastard Sword', values: { woodFinish: 'ironwood', accentColor: '', bladeLength: 1.04, guardWidth: 0.38, reinforcement: 'iron_banded', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Druid Rune Sparring Blade', values: { woodFinish: 'ironwood', accentColor: '#FF9E2C', bladeLength: 0.92, guardWidth: 0.32, reinforcement: 'leather_bound', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Ash Longsword', values: { woodFinish: 'ash', accentColor: '#3B8C5A', bladeLength: 0.80, guardWidth: 0.36, reinforcement: 'leather_bound', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_round_shield', 'training_dummy', 'squire_practice_rack', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeTaperedTube, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'ash', 'ironwood'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.38, 0.30);
    const reinforcement = pick(options.reinforcement, ['carved_wood', 'leather_bound', 'iron_banded'], 'iron_banded');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardWidth, reinforcement, nightMode, scale: S });

    const rarityMap = { carved_wood: 'common', leather_bound: 'rare', iron_banded: 'epic' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[reinforcement] || 'rare' });

    const PALETTES = {
        oak: { blade: '#A97848', guard: '#7E532E', heartwood: '#5E3B1E', grip: '#5A3A22', metal: '#6E7884', brass: '#C89B4B', tassel: '#C93B4B', glow: '#FF9E2C' },
        ash: { blade: '#C9A878', guard: '#9A754A', heartwood: '#725332', grip: '#4E3524', metal: '#8893A0', brass: '#D4A856', tassel: '#3B8C5A', glow: '#7EE787' },
        ironwood: { blade: '#6C4B36', guard: '#4B3224', heartwood: '#332118', grip: '#3A2820', metal: '#464E58', brass: '#D4A24C', tassel: '#2F6FD6', glow: '#FFB347' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.068 * S,
        ricassoH: 0.108 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.138 * S,
        bladeWShoulder: 0.158 * S,
        bladeThickX: 0.050 * S,
        rPin: 0.011 * S
    });

    const matWoodBlade = makeMat('mat_wood_blade', 'wood_natural', { color: pal.blade, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodGuard = makeMat('mat_wood_guard', 'wood_natural', { color: pal.guard, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matHeartwood = makeMat('mat_wood_heartwood', 'wood_natural', { color: pal.heartwood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_wood_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_wood_iron', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_wood_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTassel = makeMat('mat_wood_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAmber = makeMat('mat_wood_amber', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_blade) matByName.mat_wood_blade.color.set(p.blade);
        if (matByName.mat_wood_guard) matByName.mat_wood_guard.color.set(p.guard);
        if (matByName.mat_wood_heartwood) matByName.mat_wood_heartwood.color.set(p.heartwood);
        if (matByName.mat_wood_grip) matByName.mat_wood_grip.color.set(p.grip);
        if (matByName.mat_wood_iron) matByName.mat_wood_iron.color.set(p.metal);
        if (matByName.mat_wood_brass) matByName.mat_wood_brass.color.set(p.brass);
        if (matByName.mat_wood_tassel) matByName.mat_wood_tassel.color.set(p.tassel);
        if (matByName.mat_wood_amber) {
            matByName.mat_wood_amber.color.set(g);
            setDayEmissive(matByName.mat_wood_amber, g, 0.22);
            setNightEmissive(matByName.mat_wood_amber, g, 1.35);
        }
    });

    const gripRes = buildSculptedWeaponGrip({
        grip: matGrip,
        metal: reinforcement === 'carved_wood' ? matBrass : matMetal,
        gem: matAmber
    }, {
        scale: S,
        length: L.gripLen,
        radius: L.rGrip,
        wrapStyle: reinforcement === 'carved_wood' ? 'ribbed_wood' : 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.35, 0],
        [L.rGrip * 1.52, 0.012 * S],
        [L.rGrip * 1.48, 0.024 * S],
        [L.rGrip * 1.25, 0.032 * S],
        [0, 0.032 * S]
    ], 14);
    const gripBolster = makeMesh('weapon_grip_bolster', bolsterGeo, matBrass);
    gripBolster.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(gripBolster);
    bolsterGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.66, -0.026 * S], [0, -0.042 * S],
        [hw * 0.66, -0.026 * S], [hw, 0.022 * S], [hw * 0.88, 0.052 * S],
        [hw * 0.34, 0.034 * S], [0, 0.054 * S], [-hw * 0.34, 0.034 * S], [-hw * 0.88, 0.052 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matWoodGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.016 * S, 0.082 * S, 0.094 * S, 0.014 * S, 2, 2.4));
    const ecusson = markNamedPart(makeMesh('weapon_guard_ecusson', ecussonGeo, matHeartwood));
    ecusson.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(ecusson);
    ecussonGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.052 * S, 0.044 * S, 0.012 * S, 2, 2.4));
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, L.guardW * 0.30, 0.005 * S, 2, 2.3));
    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
    const pinMat = reinforcement === 'iron_banded' ? matMetal : matBrass;

    for (const sz of [-1, 1]) {
        const finial = makeMesh(`guard_quillon_${sz > 0 ? 'f' : 'b'}`, finialGeo, reinforcement === 'iron_banded' ? matMetal : matHeartwood);
        finial.position.set(0, guardY + 0.028 * S, sz * (hw - 0.008 * S));
        animGroup.add(finial);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`guard_dowel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, pinMat);
            pin.position.set(sx * (L.guardThickX * 0.50 + 0.002 * S), guardY + 0.006 * S, sz * (hw * 0.58));
            animGroup.add(pin);
        }
    }
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`guard_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWoodBlade);
        cheek.position.set(sx * (L.guardThickX * 0.50 + 0.004 * S), guardY + 0.006 * S, 0);
        animGroup.add(cheek);
    }
    finialGeo.dispose();
    cheekGeo.dispose();

    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, L.ricassoH, L.bladeWBase * 1.12, 0.014 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matHeartwood));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wood_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.heartwood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.42, w * 0.5, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.42, w * 0.5, h * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.18 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const amberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_amber', amberGeo, matAmber, false));
    amberGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.50 + 0.011 * S), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matWoodBlade, core: matHeartwood, emissive: matAmber }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: nightMode || reinforcement !== 'carved_wood'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    for (const [idx, frac] of [0.16, 0.36].entries()) {
        const py = bladeBaseY + L.bladeLen * frac;
        for (const sx of [-1, 1]) {
            const dowel = makeMesh(`blade_spine_dowel_${idx}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            dowel.position.set(sx * (L.bladeThickX * 0.44), py, 0);
            animGroup.add(dowel);
        }
    }

    if (reinforcement === 'iron_banded') {
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.026 * S, L.bladeWBase * 1.20, 0.008 * S, 2, 2.4));
        const ricassoCollar = markNamedPart(makeMesh('weapon_iron_collar', collarGeo, matMetal));
        ricassoCollar.position.set(0, ricassoY + L.ricassoH * 0.46, 0);
        animGroup.add(ricassoCollar);
        collarGeo.dispose();

        for (const [idx, frac] of [0.26, 0.52].entries()) {
            const bandW = L.bladeWBase * (1.06 - frac * 0.14);
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.014 * S, 0.032 * S, bandW, 0.008 * S, 2, 2.4));
            const band = makeMesh(`blade_iron_band_${idx}`, bandGeo, matMetal);
            band.position.set(0, bladeBaseY + L.bladeLen * frac, 0);
            animGroup.add(band);
            bandGeo.dispose();
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`band_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
                riv.position.set(sx * (L.bladeThickX * 0.50 + 0.007 * S), bladeBaseY + L.bladeLen * frac, 0);
                animGroup.add(riv);
            }
        }
    } else if (reinforcement === 'leather_bound') {
        const halfWrapGeo = wrapRibbonOnSurface(() => L.bladeWBase * 0.44, 0, 0.105 * S, {
            turns: 3.5, samples: 40, thickness: 0.009 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
        });
        const halfWrap = markNamedPart(makeMesh('blade_leather_wrap', halfWrapGeo, matGrip));
        halfWrap.scale.set(0.46, 1, 1.02);
        halfWrap.position.set(0, bladeBaseY + 0.055 * S, 0);
        animGroup.add(halfWrap);
        halfWrapGeo.dispose();

        for (const sz of [-1, 1]) {
            const lashGeo = makeTaperedTube([
                [0, guardY - 0.018 * S, sz * (L.guardW * 0.18)],
                [L.guardThickX * 0.48, guardY + 0.028 * S, sz * (L.guardW * 0.10)],
                [0, ricassoY + 0.028 * S, -sz * (L.bladeWBase * 0.44)]
            ], [0.009 * S, 0.010 * S, 0.009 * S], 14, 6, { profile: 'strap', aspect: 0.45 });
            animGroup.add(makeMesh(`guard_leather_lash_${sz > 0 ? 'f' : 'b'}`, lashGeo, matGrip));
            lashGeo.dispose();
        }
    }

    pinGeo.dispose();

    if (reinforcement !== 'carved_wood') {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.013 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}