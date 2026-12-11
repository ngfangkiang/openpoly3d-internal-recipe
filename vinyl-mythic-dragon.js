// Asset: vinyl_mythic_dragon | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'vinyl_mythic_dragon',
    name: 'Vinyl Mythic Dragon',
    pack: 'fantasy_elven',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'swimming_creature', 'bioluminescent_lure'],
    sceneTags: ['dragon', 'fantasy', 'mount', 'vinyl_chibi', 'mythic', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_ember', options: ['ruby_ember', 'emerald_forest', 'sapphire_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.30, min: 1.10, max: 1.55, step: 0.15 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.65, min: 0.50, max: 0.85, step: 0.05 },
        hornStyle: { type: 'select', group: 'structure', default: 'curved', options: ['curved', 'straight', 'none'] },
        hasDorsalPlates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Ember Dragon', values: { colorway: 'ruby_ember', accentColor: '', bodyLength: 1.30, wingSpan: 0.65, hornStyle: 'curved', hasDorsalPlates: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Hatchling', values: { colorway: 'emerald_forest', accentColor: '', bodyLength: 1.10, wingSpan: 0.50, hornStyle: 'none', hasDorsalPlates: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Wyrm', values: { colorway: 'sapphire_frost', accentColor: '', bodyLength: 1.55, wingSpan: 0.85, hornStyle: 'curved', hasDorsalPlates: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Astral Nether Dragon', values: { colorway: 'sapphire_frost', accentColor: '#FF3B6B', bodyLength: 1.30, wingSpan: 0.70, hornStyle: 'straight', hasDorsalPlates: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forest Drake', values: { colorway: 'emerald_forest', accentColor: '#FF9E2C', bodyLength: 1.40, wingSpan: 0.75, hornStyle: 'curved', hasDorsalPlates: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_wings', 'medieval_stable', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeRoundedBox, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_ember', 'emerald_forest', 'sapphire_frost'], 'ruby_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.10, 1.55, 1.30);
    const wingSpan = clamp(options.wingSpan, 0.50, 0.85, 0.65);
    const hornStyle = pick(options.hornStyle, ['curved', 'straight', 'none'], 'curved');
    const hasDorsalPlates = options.hasDorsalPlates !== undefined ? Boolean(options.hasDorsalPlates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hornStyle, hasDorsalPlates, nightMode, scale: S });

    const PALETTES = {
        ruby_ember: { body: '#C93B4B', belly: '#FFF6E5', wing: '#5A1B24', glow: '#FF9E2C' },
        emerald_forest: { body: '#2E6F40', belly: '#FFF6E5', wing: '#1A3F24', glow: '#56A846' },
        sapphire_frost: { body: '#2F6FD6', belly: '#EEF5FB', wing: '#18386B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.26 * S, chestRy: 0.30 * S, headLen: 0.45 * S, wingSpan: wingSpan * S, tailLen: 0.70 * S
    });

    const matBody = makeMat('mat_drag_body', 'organic_skin', { color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_drag_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02 });
    const matWing = makeMat('mat_drag_wing', 'secondary_trim', { color: pal.wing, roughness: 0.52, metalness: 0.03, side: THREE.DoubleSide, depthWrite: true });
    const matHorn = makeMat('mat_drag_horn', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.52 });
    const matGlow = makeMat('mat_drag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drag_body) matByName.mat_drag_body.color.set(p.body);
        if (matByName.mat_drag_belly) matByName.mat_drag_belly.color.set(p.belly);
        if (matByName.mat_drag_wing) matByName.mat_drag_wing.color.set(p.wing);
        if (matByName.mat_drag_glow) {
            matByName.mat_drag_glow.color.set(g);
            setDayEmissive(matByName.mat_drag_glow, g, 0.40);
            setNightEmissive(matByName.mat_drag_glow, g, 1.60);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0.40 * S, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-20, 20] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.70, 0.03 * S, { dorsalRidge: 0.08, sternalKeel: 0.12 });
    bodyPivot.add(markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.25, L.len * 0.60, 0.012 * S, 1 / (sMid.rx * 1.10), 0, { oval: 0.80 });
    const bellyMesh = makeMesh('dragon_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.05 * S, L.halfL - 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = { headProfile: 'reptilian_alligator', headLen: L.headLen, craniumW: 0.28 * S, craniumH: 0.24 * S, snoutW: 0.18 * S, snoutH: 0.14 * S, snoutDrop: 0.03 * S };
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matWing }, { archetypeRole: 'reptilian_alligator', irisColor: glowHex });

    if (hornStyle === 'curved') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornGeo = makeTaperedTube([
                [sgn * 0.08 * S, 0.12 * S, -0.05 * S],
                [sgn * 0.14 * S, 0.28 * S, -0.16 * S],
                [sgn * 0.22 * S, 0.38 * S, -0.32 * S]
            ], [0.032 * S, 0.020 * S, 0.008 * S], 10, 6);
            headPivot.add(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn));
            hornGeo.dispose();
        }
    } else if (hornStyle === 'straight') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornGeo = makeTaperedTube([
                [sgn * 0.08 * S, 0.12 * S, -0.05 * S],
                [sgn * 0.10 * S, 0.35 * S, -0.22 * S]
            ], [0.028 * S, 0.005 * S], 8, 4);
            headPivot.add(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn));
            hornGeo.dispose();
        }
    }

    if (hasDorsalPlates) {
        for (let i = 0; i < 5; i++) {
            const t = (i / 4) * 2.0 - 1.0;
            const zVal = t * L.halfL * 0.70;
            const sPt = torsoSpec.evalAtZ(zVal);
            const plateGeo = makeRoundedBox(0.016 * S, 0.08 * S, 0.08 * S, 0.008 * S, 1, 2.2);
            const plate = makeMesh(`dragon_plate_${i}`, plateGeo, matHorn);
            plate.position.set(0, sPt.topY + 0.03 * S, zVal);
            plate.rotation.x = 0.15;
            bodyPivot.add(plate);
            plateGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingBasePt = torsoSpec.evalSurfaceAt(L.halfL * 0.10, sgn * (85 * Math.PI / 180), 0.05 * S);
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, wingBasePt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-40, 40] }
        }));

        const sStrut = makeTaperedTube([[0, 0, 0], [sgn * L.wingSpan * 0.40, 0.15 * S, 0], [sgn * L.wingSpan, 0.30 * S, -0.15 * S]], [0.035 * S, 0.020 * S, 0.010 * S], 8, 5);
        wingPivot.add(makeMesh(`wing_strut_${side}`, sStrut, matBody));
        sStrut.dispose();

        const patchW = L.wingSpan * 0.90;
        const patchH = L.wingSpan * 0.50;
        const wingMembraneGeo = makeCurvedPatch(patchW, patchH, 0.008 * S, 1 / (patchW * 1.15), 0, { oval: 0.75 });
        const membrane = makeMesh(`wing_membrane_${side}`, wingMembraneGeo, matWing);
        membrane.position.set(sgn * patchW * 0.46, 0.08 * S, -patchH * 0.22);
        membrane.rotation.x = Math.PI * 0.46;
        wingPivot.add(membrane);
        wingMembraneGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'dragon_tail',
        length: L.tailLen, rMid: 0.075 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] } });
    }

    const flameSpadeGeo = makeFaceted(new THREE.ConeGeometry(0.065 * S, 0.15 * S, 4));
    const flameSpade = makeMesh('dragon_tail_spade', flameSpadeGeo, matGlow, false);
    flameSpade.position.set(0, 0, -L.tailLen * 0.25);
    flameSpade.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(flameSpade);

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}