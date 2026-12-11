// Asset: siege_fire_arrow | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 4-Stage Incendiary Siege Ordinance (Barbed Broadhead + Iron Pitch Cage/Vial + Ember Shield + Spiral-Wrapped Oak Shaft + Helical Fletching)

export const meta = {
    id: 'siege_fire_arrow',
    name: 'Siege Fire Arrow',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'incendiary'],
    sceneTags: ['projectile', 'arrow', 'fire_arrow', 'siege', 'medieval', 'incendiary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_iron', options: ['ember_iron', 'royal_brass', 'wildfire_alchemical'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'cage_broadhead', options: ['cage_broadhead', 'armor_piercing', 'pitch_vial'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.08, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasFlameShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Siege Fire Cage',
            values: { colorway: 'ember_iron', warheadStyle: 'cage_broadhead', shaftLength: 0.94, finCount: 3, hasFlameShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Armor-Piercing Bolt',
            values: { colorway: 'ember_iron', warheadStyle: 'armor_piercing', shaftLength: 0.74, finCount: 3, hasFlameShroud: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Royal Siege Greatarrow',
            values: { colorway: 'royal_brass', warheadStyle: 'cage_broadhead', shaftLength: 1.08, finCount: 4, hasFlameShroud: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Blazing Night Volley',
            values: { colorway: 'ember_iron', warheadStyle: 'cage_broadhead', shaftLength: 0.98, finCount: 3, hasFlameShroud: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Wildfire Pitch Vial',
            values: { colorway: 'wildfire_alchemical', warheadStyle: 'pitch_vial', shaftLength: 0.86, finCount: 4, hasFlameShroud: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_ballista_bolt', 'medieval_heavy_longbow', 'alchemical_pitch_pot', 'burning_fire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_iron', 'royal_brass', 'wildfire_alchemical'], 'ember_iron');
    const warheadStyle = pick(options.warheadStyle, ['cage_broadhead', 'armor_piercing', 'pitch_vial'], 'cage_broadhead');
    const shaftLength = clamp(options.shaftLength, 0.74, 1.08, 0.94);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasFlameShroud = options.hasFlameShroud !== undefined ? Boolean(options.hasFlameShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasFlameShroud, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: colorway === 'royal_brass' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        ember_iron: {
            head: '#B8C4D0', iron: '#3A414A', collar: '#D4A24C', shaft: '#7A4F2B',
            wrap: '#4E3220', pitch: '#2F2623', vane: '#C93B4B', glass: '#B8E2F2',
            glow: '#FF6B1A', halo: '#FF9E2C'
        },
        royal_brass: {
            head: '#DCE4EC', iron: '#4B525C', collar: '#E2B44B', shaft: '#6E4726',
            wrap: '#5A3A22', pitch: '#3A2A22', vane: '#FFF2D6', glass: '#D2EEF8',
            glow: '#FF8C1A', halo: '#FFD166'
        },
        wildfire_alchemical: {
            head: '#B5C2CC', iron: '#333C42', collar: '#C89B42', shaft: '#5E422C',
            wrap: '#3D2E28', pitch: '#2A332C', vane: '#3B8C5A', glass: '#9CE8C4',
            glow: '#42F56C', halo: '#A8FF60'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_iron;

    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.017 * S,
        headLen: 0.165 * S,
        cageLen: 0.145 * S,
        collarLen: 0.088 * S,
        rCage: 0.052 * S,
        rShield: 0.044 * S,
        vaneLen: 0.195 * S
    });

    const matHead = makeMat('mat_siege_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matCollar = makeMat('mat_siege_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matShaft = makeMat('mat_siege_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_siege_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matPitch = makeMat('mat_siege_pitch', 'secondary_trim', {
        color: pal.pitch, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y',
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.12, nightEmissive: pal.glow, nightEmissiveIntensity: 0.45
    });
    const matVane = makeMat('mat_siege_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_siege_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_siege_fire_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.65, nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });
    const matHalo = makeMat('mat_siege_fire_halo', 'emissive_core', {
        color: pal.halo, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.42 : 0.28, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.35 : 0.55,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.55, nightEmissive: pal.halo, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_iron;
        if (matByName.mat_siege_head) matByName.mat_siege_head.color.set(p.head);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_collar) matByName.mat_siege_collar.color.set(p.collar);
        if (matByName.mat_siege_shaft) matByName.mat_siege_shaft.color.set(p.shaft);
        if (matByName.mat_siege_wrap) matByName.mat_siege_wrap.color.set(p.wrap);
        if (matByName.mat_siege_pitch) {
            matByName.mat_siege_pitch.color.set(p.pitch);
            setDayEmissive(matByName.mat_siege_pitch, p.glow, 0.12);
            setNightEmissive(matByName.mat_siege_pitch, p.glow, 0.45);
        }
        if (matByName.mat_siege_vane) matByName.mat_siege_vane.color.set(p.vane);
        if (matByName.mat_siege_glass) matByName.mat_siege_glass.color.set(p.glass);
        if (matByName.mat_siege_fire_core) {
            matByName.mat_siege_fire_core.color.set(p.glow);
            setDayEmissive(matByName.mat_siege_fire_core, p.glow, 0.65);
            setNightEmissive(matByName.mat_siege_fire_core, p.glow, 1.65);
        }
        if (matByName.mat_siege_fire_halo) {
            matByName.mat_siege_fire_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_siege_fire_halo, p.halo, 0.55);
            setNightEmissive(matByName.mat_siege_fire_halo, p.halo, 1.35);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.042 * S;
    const cageRearZ = L.halfL - L.headLen - L.cageLen;
    const cageFrontZ = L.halfL - L.headLen;
    const cageMidZ = (cageRearZ + cageFrontZ) * 0.5;
    const tipZ = cageFrontZ + L.headLen;

    // Stage 3 base: heavy tapered hardwood siege shaft
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.90, shaftStartZ],
        [L.rShaft * 1.02, shaftStartZ + 0.10 * S],
        [L.rShaft * 1.06, 0],
        [L.rShaft * 1.14, cageFrontZ + 0.015 * S],
        [0, cageFrontZ + 0.015 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 1: Sculpted Warhead Blade & Barbs
    const bladeWBase = warheadStyle === 'armor_piercing' ? 0.046 * S : 0.064 * S;
    const bladeWShoulder = warheadStyle === 'armor_piercing' ? 0.056 * S : 0.084 * S;
    const bladeThick = warheadStyle === 'armor_piercing' ? 0.032 * S : 0.024 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.headLen, bladeWBase, bladeWShoulder, bladeThick, 0.44), 0.18
    );
    bladeGeo.rotateX(Math.PI * 0.5);
    const mainBlade = markNamedPart(makeMesh('proj_warhead_blade', bladeGeo, matHead));
    mainBlade.position.set(0, 0, cageFrontZ - 0.012 * S);
    spinPivot.add(mainBlade);
    bladeGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.066 * S, -0.044 * S], [0.048 * S, 0.026 * S], [0, 0.078 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    for (const sgn of [-1, 1]) {
        const barb = makeMesh(`proj_warhead_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matHead);
        barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
        barb.position.set(0, 0, cageFrontZ + 0.042 * S);
        spinPivot.add(barb);
    }
    barbGeo.dispose();

    // Stage 1b: Structural Warhead Payload (Cage / Bodkin Buttresses / Alchemical Pitch Vial)
    if (warheadStyle === 'cage_broadhead') {
        const pitchGeo = makeSmoothBlob(L.rCage * 0.72, {
            wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.48, seed: 17
        });
        const pitchMesh = markNamedPart(makeMesh('proj_pitch_bundle', pitchGeo, matPitch));
        pitchMesh.position.set(0, 0, cageMidZ);
        spinPivot.add(pitchMesh);
        pitchGeo.dispose();

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShaft * 1.55, 0], [L.rShaft * 1.65, 0.006 * S],
            [L.rShaft * 1.65, 0.020 * S], [L.rShaft * 1.45, 0.024 * S], [0, 0.024 * S]
        ], 14));
        ringGeo.rotateX(Math.PI * 0.5);
        for (const [tag, rz] of [['rear', cageRearZ - 0.008 * S], ['front', cageFrontZ - 0.018 * S]]) {
            const cRing = makeMesh(`proj_cage_ring_${tag}`, ringGeo, matIron);
            cRing.position.set(0, 0, rz);
            spinPivot.add(cRing);
        }
        ringGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cy = Math.sin(ang);
            const ribPts = [
                [cx * L.rShaft * 1.38, cy * L.rShaft * 1.38, cageRearZ],
                [cx * L.rCage * 0.96, cy * L.rCage * 0.96, cageRearZ + L.cageLen * 0.28],
                [cx * L.rCage * 1.04, cy * L.rCage * 1.04, cageMidZ],
                [cx * L.rCage * 0.92, cy * L.rCage * 0.92, cageFrontZ - L.cageLen * 0.24],
                [cx * L.rShaft * 1.35, cy * L.rShaft * 1.35, cageFrontZ - 0.006 * S]
            ];
            const cageRibGeo = makeTaperedTube(ribPts, 0.0065 * S, 14, 6, { profile: 'rect', aspect: 0.72 });
            spinPivot.add(makeMesh(`proj_cage_rib_${i + 1}`, cageRibGeo, matIron));
            cageRibGeo.dispose();
        }
    } else if (warheadStyle === 'armor_piercing') {
        const coreSlugGeo = makeLatheProfile([
            [0, 0], [L.rShaft * 1.65, 0.012 * S], [L.rShaft * 1.92, L.cageLen * 0.45],
            [L.rShaft * 1.55, L.cageLen * 0.88], [0, L.cageLen]
        ], 12);
        coreSlugGeo.rotateX(Math.PI * 0.5);
        const coreSlug = markNamedPart(makeMesh('proj_pitch_bundle', coreSlugGeo, matPitch));
        coreSlug.position.set(0, 0, cageRearZ);
        spinPivot.add(coreSlug);
        coreSlugGeo.dispose();

        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [L.cageLen * 0.92, 0], [L.cageLen * 0.78, 0.032 * S],
            [L.cageLen * 0.25, 0.038 * S], [0.012 * S, 0.016 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const fin = makeMesh(`proj_bodkin_fin_${i + 1}`, buttressGeo, matIron);
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0, 0, ang);
            fin.position.set(Math.cos(ang) * L.rShaft * 1.20, Math.sin(ang) * L.rShaft * 1.20, cageRearZ + 0.006 * S);
            spinPivot.add(fin);
        }
        buttressGeo.dispose();

        const armorBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShaft * 1.85, 0.004 * S], [L.rShaft * 1.92, 0.018 * S], [L.rShaft * 1.75, 0.024 * S], [0, 0.024 * S]
        ], 12));
        armorBandGeo.rotateX(Math.PI * 0.5);
        for (const [idx, bz] of [[1, cageRearZ + 0.022 * S], [2, cageFrontZ - 0.036 * S]]) {
            const ab = makeMesh(`proj_armor_band_${idx}`, armorBandGeo, matCollar);
            ab.position.set(0, 0, bz);
            spinPivot.add(ab);
        }
        armorBandGeo.dispose();
    } else {
        const liqGeo = makeLatheProfile([
            [0, 0.012 * S], [L.rCage * 0.62, 0.026 * S], [L.rCage * 0.76, L.cageLen * 0.50],
            [L.rCage * 0.58, L.cageLen * 0.80], [0, L.cageLen * 0.88]
        ], 14);
        liqGeo.rotateX(Math.PI * 0.5);
        const liqMesh = markNamedPart(makeMesh('proj_vial_liquid', liqGeo, matGlow, false));
        liqMesh.position.set(0, 0, cageRearZ + 0.008 * S);
        spinPivot.add(liqMesh);
        liqGeo.dispose();

        const vialGeo = makeLatheProfile([
            [0, 0], [L.rShaft * 1.45, 0.008 * S], [L.rCage * 0.94, L.cageLen * 0.35],
            [L.rCage * 0.98, L.cageLen * 0.58], [L.rShaft * 1.62, L.cageLen * 0.90],
            [L.rShaft * 1.38, L.cageLen], [0, L.cageLen]
        ], 16);
        vialGeo.rotateX(Math.PI * 0.5);
        const vialMesh = markNamedPart(makeMesh('proj_vial_glass', vialGeo, matGlass, false));
        vialMesh.position.set(0, 0, cageRearZ);
        spinPivot.add(vialMesh);
        vialGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShaft * 1.68, 0.004 * S], [L.rShaft * 1.68, 0.024 * S], [L.rShaft * 1.40, 0.028 * S], [0, 0.028 * S]
        ], 12));
        capGeo.rotateX(Math.PI * 0.5);
        const capMesh = makeMesh('proj_vial_cap', capGeo, matCollar);
        capMesh.position.set(0, 0, cageFrontZ - 0.020 * S);
        spinPivot.add(capMesh);
        capGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const cx = Math.cos(ang);
            const cy = Math.sin(ang);
            const strapPts = [
                [cx * L.rShaft * 1.40, cy * L.rShaft * 1.40, cageRearZ],
                [cx * L.rCage * 1.03, cy * L.rCage * 1.03, cageMidZ],
                [cx * L.rShaft * 1.50, cy * L.rShaft * 1.50, cageFrontZ - 0.008 * S]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 12, 6, { profile: 'strap' });
            spinPivot.add(makeMesh(`proj_vial_strap_${i + 1}`, strapGeo, matCollar));
            strapGeo.dispose();
        }
    }

    // Stage 2: Ember Deflector Shield, Heavy Ferrule Collar, Cooling Vents & Rivets
    const shieldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.45, 0], [L.rShield, 0.012 * S],
        [L.rShield * 1.04, 0.024 * S], [L.rShaft * 1.55, 0.032 * S], [0, 0.032 * S]
    ], 16));
    shieldGeo.rotateX(Math.PI * 0.5);
    const emberShield = markNamedPart(makeMesh('proj_ember_shield', shieldGeo, matIron));
    emberShield.position.set(0, 0, cageRearZ - 0.024 * S);
    spinPivot.add(emberShield);
    shieldGeo.dispose();

    const rivetGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`proj_shield_rivet_${i + 1}`, rivetGeo, matCollar);
        riv.position.set(Math.cos(ang) * L.rShield * 0.72, Math.sin(ang) * L.rShield * 0.72, cageRearZ - 0.016 * S);
        spinPivot.add(riv);
    }
    rivetGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.15, 0], [L.rShaft * 1.72, 0.014 * S],
        [L.rShaft * 1.82, L.collarLen * 0.62], [L.rShaft * 1.58, L.collarLen], [0, L.collarLen]
    ], 14));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('proj_ferrule_collar', collarGeo, matCollar));
    collar.position.set(0, 0, cageRearZ - L.collarLen - 0.012 * S);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.020 * S, 0.048 * S, 0.015 * S, 0.004 * S, 0.007 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matIron);
        vent.position.set(Math.cos(ang) * L.rShaft * 1.62, Math.sin(ang) * L.rShaft * 1.62, cageRearZ - L.collarLen * 0.52 - 0.012 * S);
        vent.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 3b: Spiral Leather/Wire Grip Wrap, Iron Reinforcement Bands, Splints & Stencil
    const wrapStartZ = shaftStartZ + L.vaneLen + 0.04 * S;
    const wrapEndZ = cageRearZ - L.collarLen - 0.03 * S;
    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 7;
        const r = L.rShaft + 0.0035 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapStartZ + t * (wrapEndZ - wrapStartZ)]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('proj_shaft_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.05, 0], [L.rShaft * 1.38, 0.004 * S],
        [L.rShaft * 1.38, 0.022 * S], [L.rShaft * 1.05, 0.026 * S], [0, 0.026 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, wrapStartZ - 0.018 * S], [2, (wrapStartZ + wrapEndZ) * 0.5], [3, wrapEndZ + 0.004 * S]]) {
        const band = makeMesh(`proj_shaft_band_${bi}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribLen = Math.max(0.14 * S, (wrapEndZ - wrapStartZ) * 0.85);
    const ribGeo = makeRoundedBox(0.0055 * S, 0.0055 * S, ribLen, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`proj_shaft_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(ang) * (L.rShaft + 0.0012 * S), Math.sin(ang) * (L.rShaft + 0.0012 * S), (wrapStartZ + wrapEndZ) * 0.5);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const matStencil = makeCanvasDecal('mat_siege_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2420';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FIRE-IV', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 128, height: 64, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('proj_ordnance_stencil', collar, matStencil, [0.026 * S, 0.022 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Helical-Canted Notched Siege Fletching Vanes, Binding & Recessed Nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.88, 0], [L.vaneLen, 0.048 * S],
        [L.vaneLen * 0.58, 0.062 * S], [L.vaneLen * 0.44, 0.038 * S],
        [L.vaneLen * 0.28, 0.054 * S], [0.022 * S, 0.022 * S]
    ], 0.0065 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`proj_fletching_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.078, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.85, Math.sin(ang) * L.rShaft * 0.85, shaftStartZ + 0.022 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const fletchBindGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.15, 0], [L.rShaft * 1.36, 0.006 * S],
        [L.rShaft * 1.36, 0.022 * S], [L.rShaft * 1.12, 0.028 * S], [0, 0.028 * S]
    ], 12);
    fletchBindGeo.rotateX(Math.PI * 0.5);
    const fletchBind = makeMesh('proj_fletch_binding', fletchBindGeo, matWrap);
    fletchBind.position.set(0, 0, shaftStartZ + 0.008 * S);
    spinPivot.add(fletchBind);
    fletchBindGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rShaft * 2.25, L.rShaft * 2.25, 0.046 * S, 0.0055 * S, 0.024 * S, 0.003 * S);
    const nock = markNamedPart(makeMesh('proj_rear_nock', nockGeo, matCollar));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, shaftStartZ - 0.016 * S);
    spinPivot.add(nock);
    nockGeo.dispose();

    // Incendiary Energy Core & Flame Shroud (core_pivot)
    if (hasFlameShroud) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, cageMidZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const flameGeo = makeLatheProfile([
            [0, -0.068 * S], [0.028 * S, -0.052 * S], [0.056 * S, -0.015 * S],
            [0.052 * S, 0.028 * S], [0.030 * S, 0.064 * S], [0, 0.092 * S]
        ], 14);
        flameGeo.rotateX(Math.PI * 0.5);
        const flamePair = makeVolumetricShellPair('proj_flame_shroud', flameGeo, matGlow, matHalo, {
            coreScale: 0.72, gltfSafeOpaqueCore: true
        });
        flamePair.coreMesh.userData.allowFloat = true;
        flamePair.haloMesh.userData.allowFloat = true;
        corePivot.add(flamePair.group);
        flameGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const spark = makeMesh(`proj_ember_spark_${i + 1}`, sparkGeo, matGlow, false);
            spark.position.set(Math.cos(ang) * 0.068 * S, Math.sin(ang) * 0.068 * S, (i - 1) * 0.026 * S);
            spark.userData.allowFloat = true;
            corePivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, tipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.039 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}