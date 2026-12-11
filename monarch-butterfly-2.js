// Asset: monarch_butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Description: Stylized vinyl-toy style Monarch Butterfly with layered wings and segmented organic body.

export const meta = {
    id: 'monarch_butterfly',
    name: 'Monarch Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollinator'],
    sceneTags: ['insect', 'butterfly', 'nature', 'micro', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monarch_orange', options: ['monarch_orange', 'luna_emerald', 'emperor_purple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.15, step: 0.05 },
        antennaLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        hasSpottedPattern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Monarch', values: { colorway: 'monarch_orange', accentColor: '', bodyThickness: 0.14, wingSpan: 0.90, antennaLength: 0.24, hasSpottedPattern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cute Pygmy', values: { colorway: 'luna_emerald', accentColor: '', bodyThickness: 0.11, wingSpan: 0.72, antennaLength: 0.18, hasSpottedPattern: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Royal Emperor', values: { colorway: 'emperor_purple', accentColor: '', bodyThickness: 0.18, wingSpan: 1.10, antennaLength: 0.30, hasSpottedPattern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Luna', values: { colorway: 'luna_emerald', accentColor: '#00E5FF', bodyThickness: 0.14, wingSpan: 0.95, antennaLength: 0.24, hasSpottedPattern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silkwing Glider', values: { colorway: 'emperor_purple', accentColor: '#FF3B6B', bodyThickness: 0.13, wingSpan: 1.05, antennaLength: 0.28, hasSpottedPattern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['beetle_defender', 'stag_horned_goliath', 'honeybee_worker', 'rose_bloom_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeTaperedTube, makeRoundedBox, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monarch_orange', 'luna_emerald', 'emperor_purple'], 'monarch_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.10, 0.20, 0.14);
    const wingSpan = clamp(options.wingSpan, 0.70, 1.15, 0.90);
    const antennaLength = clamp(options.antennaLength, 0.16, 0.32, 0.24);
    const hasSpottedPattern = options.hasSpottedPattern !== undefined ? Boolean(options.hasSpottedPattern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, wingSpan, antennaLength, hasSpottedPattern, nightMode, scale: S });

    const PALETTES = {
        monarch_orange: { wingBase: '#E65C00', wingTrim: '#1F1F1F', spots: '#FFFFFF', body: '#2E2A27', eye: '#111111', glow: '#FF9E2C' },
        luna_emerald: { wingBase: '#3BD99F', wingTrim: '#1F3D33', spots: '#C7FFF0', body: '#3A423E', eye: '#1A2420', glow: '#00E5FF' },
        emperor_purple: { wingBase: '#8E44AD', wingTrim: '#2C1338', spots: '#F3E5F5', body: '#211B24', eye: '#0D0910', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.monarch_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLen: 0.64 * S,
        bodyR: bodyThickness * 0.5 * S,
        wingW: wingSpan * 0.5 * S,
        antLen: antennaLength * S
    });

    const matWingBase = makeMat('mat_bf_wing_base', 'primary_surface', { color: pal.wingBase, roughness: 0.42, metalness: 0.05 });
    const matWingTrim = makeMat('mat_bf_wing_trim', 'secondary_trim', { color: pal.wingTrim, roughness: 0.55, metalness: 0.02 });
    const matSpots = makeMat('mat_bf_spots', 'cloth_accent', { color: pal.spots, roughness: 0.60, metalness: 0.0 });
    const matBody = makeMat('mat_bf_body', 'organic_skin', { color: pal.body, roughness: 0.72, metalness: 0.03, microKind: 'scales' });
    const matEye = makeMat('mat_bf_eye', 'organic_skin', { color: pal.eye, roughness: 0.08, metalness: 0.15 });
    const matGlow = makeMat('mat_bf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monarch_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bf_wing_base) matByName.mat_bf_wing_base.color.set(p.wingBase);
        if (matByName.mat_bf_wing_trim) matByName.mat_bf_wing_trim.color.set(p.wingTrim);
        if (matByName.mat_bf_spots) matByName.mat_bf_spots.color.set(p.spots);
        if (matByName.mat_bf_body) matByName.mat_bf_body.color.set(p.body);
        if (matByName.mat_bf_eye) matByName.mat_bf_eye.color.set(p.eye);
        if (matByName.mat_bf_glow) {
            matByName.mat_bf_glow.color.set(g);
            setDayEmissive(matByName.mat_bf_glow, g, 0.35);
            setNightEmissive(matByName.mat_bf_glow, g, 1.80);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-20, 20] }
    }));

    // 1. Thorax (Center segment)
    const thoraxR = L.bodyR * 1.15;
    const thoraxGeo = makeRoundedBox(thoraxR * 2.1, thoraxR * 2.0, L.totalLen * 0.34, 0.02 * S);
    const thoraxMesh = makeMesh('bf_thorax', thoraxGeo, matBody);
    thoraxMesh.position.set(0, 0.01 * S, 0);
    bodyPivot.add(thoraxMesh);

    // 2. Abdomen (Rear segment)
    const abdoPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, 0.01 * S, -L.totalLen * 0.17], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 25], y: [-15, 15] }
    }));
    
    // Segmented Abdomen Tube
    const abdoGeo = makeTaperedTube([
        [0, 0, 0],
        [0, -0.01 * S, -L.totalLen * 0.14],
        [0, -0.03 * S, -L.totalLen * 0.28],
        [0, -0.06 * S, -L.totalLen * 0.42]
    ], [thoraxR * 0.9, thoraxR * 0.8, thoraxR * 0.6, thoraxR * 0.3], 12, 8, { profile: 'circle' });
    abdoPivot.add(makeMesh('bf_abdomen', abdoGeo, matBody));
    abdoGeo.dispose();

    // 3. Head & Face
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.totalLen * 0.17], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-10, 10] }
    }));
    
    const headGeo = makeRoundedBox(thoraxR * 1.6, thoraxR * 1.6, thoraxR * 1.4, 0.015 * S);
    headPivot.add(makeMesh('bf_head', headGeo, matBody));

    // Eyes
    for (const sgn of [-1, 1]) {
        const eyeMesh = makeMesh(`bf_eye_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.SphereGeometry(thoraxR * 0.45, 12, 12)), matEye);
        eyeMesh.position.set(sgn * thoraxR * 0.72, 0.02 * S, thoraxR * 0.42);
        eyeMesh.scale.set(1.0, 1.2, 0.9);
        headPivot.add(eyeMesh);
    }

    // Antennae
    for (const sgn of [-1, 1]) {
        const antCurve = makeTaperedTube([
            [sgn * 0.02 * S, 0.04 * S, 0.04 * S],
            [sgn * 0.06 * S, L.antLen * 0.4, 0.08 * S],
            [sgn * 0.14 * S, L.antLen * 0.8, 0.14 * S],
            [sgn * 0.22 * S, L.antLen, 0.16 * S]
        ], [0.008 * S, 0.006 * S, 0.005 * S, 0.004 * S], 8, 6);
        headPivot.add(makeMesh(`bf_antenna_${sgn > 0 ? 'l' : 'r'}`, antCurve, matWingTrim));
        antCurve.dispose();

        // Bulbous Tip
        const tipMesh = makeMesh(`bf_antenna_tip_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.SphereGeometry(0.018 * S, 8, 8)), nightMode ? matGlow : matWingBase);
        tipMesh.position.set(sgn * 0.22 * S, L.antLen, 0.16 * S);
        headPivot.add(tipMesh);
    }

    // Proboscis
    const proboscisCurve = makeTaperedTube([
        [0, -0.04 * S, 0.06 * S],
        [0, -0.10 * S, 0.08 * S],
        [0, -0.09 * S, 0.02 * S],
        [0, -0.05 * S, 0.03 * S]
    ], [0.007 * S, 0.005 * S, 0.003 * S, 0.002 * S], 8, 8);
    headPivot.add(makeMesh('bf_proboscis', proboscisCurve, matWingTrim));
    proboscisCurve.dispose();

    // 4. Wings (Dual articulators using biped_wing/aquatic_flyer kinematic roles)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Main wing root connector bone
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * thoraxR * 0.8, thoraxR * 0.5, 0], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-40, 45] }
        }));
        registerJoint(wingPivot, { role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-40, 45] } });

        // Forewing (Upper large wing)
        const forePivot = makeBonePivot(`forewing_${side}_offset`, wingPivot, [0, 0, 0.02 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-10, 10] }
        });
        
        // Wing shape built using rounded extrudes of plates
        const foreWingGeo = makeRoundedBox(L.wingW * 0.88, 0.008 * S, L.wingW * 0.72, 0.004 * S);
        const foreWing = makeMesh(`bf_forewing_plate_${side}`, foreWingGeo, matWingBase);
        foreWing.position.set(sgn * L.wingW * 0.44, 0, L.wingW * 0.15);
        foreWing.rotation.y = sgn * -0.15; // Swept slightly forward
        forePivot.add(foreWing);

        // Wing Border/Trim for Pop-Mart premium feel
        const foreBorderGeo = makeRoundedBox(L.wingW * 0.92, 0.012 * S, L.wingW * 0.76, 0.006 * S);
        const foreBorder = makeMesh(`bf_forewing_border_${side}`, foreBorderGeo, matWingTrim);
        foreBorder.position.set(sgn * L.wingW * 0.44, -0.001 * S, L.wingW * 0.15);
        foreBorder.rotation.y = sgn * -0.15;
        forePivot.add(foreBorder);

        // Decorative Spots
        if (hasSpottedPattern) {
            for (let i = 0; i < 3; i++) {
                const spotGeo = makeRoundedBox(0.04 * S * (3 - i), 0.014 * S, 0.03 * S * (i + 1), 0.003 * S);
                const spot = makeMesh(`bf_forewing_spot_${side}_${i}`, spotGeo, nightMode ? matGlow : matSpots);
                spot.position.set(sgn * L.wingW * (0.35 + i * 0.18), 0.004 * S, L.wingW * (0.10 + i * 0.08));
                spot.rotation.y = sgn * -0.15;
                forePivot.add(spot);
            }
        }

        // Hindwing (Lower small wing)
        const hindPivot = makeBonePivot(`hindwing_${side}_offset`, wingPivot, [0, -0.02 * S, -0.04 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-8, 8] }
        });

        const hindWingGeo = makeRoundedBox(L.wingW * 0.64, 0.007 * S, L.wingW * 0.54, 0.004 * S);
        const hindWing = makeMesh(`bf_hindwing_plate_${side}`, hindWingGeo, matWingBase);
        hindWing.position.set(sgn * L.wingW * 0.32, 0, -L.wingW * 0.22);
        hindWing.rotation.y = sgn * 0.12; // Swept backwards
        hindPivot.add(hindWing);

        const hindBorderGeo = makeRoundedBox(L.wingW * 0.68, 0.011 * S, L.wingW * 0.58, 0.005 * S);
        const hindBorder = makeMesh(`bf_hindwing_border_${side}`, hindBorderGeo, matWingTrim);
        hindBorder.position.set(sgn * L.wingW * 0.32, -0.001 * S, -L.wingW * 0.22);
        hindBorder.rotation.y = sgn * 0.12;
        hindPivot.add(hindBorder);

        // Hindwing spots
        if (hasSpottedPattern) {
            const hSpotGeo = makeRoundedBox(0.05 * S, 0.013 * S, 0.05 * S, 0.003 * S);
            const hSpot = makeMesh(`bf_hindwing_spot_${side}`, hSpotGeo, nightMode ? matGlow : matSpots);
            hSpot.position.set(sgn * L.wingW * 0.42, 0.004 * S, -L.wingW * 0.25);
            hSpot.rotation.y = sgn * 0.12;
            hindPivot.add(hSpot);
        }
    }

    // Sockets & Colliders
    addSocket('head_top', headPivot, [0, thoraxR * 0.9, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('thorax_ride', bodyPivot, [0, thoraxR * 1.1, 0], [0, 0, 0], { accepts: ['saddle', 'micro_rider'] });
    addAutoCollider(animGroup, { name: 'col_bf_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'center',
        rigMetrics: { wingSpan: Number(wingSpan.toFixed(4)) }
    });
}