// Asset: hanging_blood_bag | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: bottom-only
// Stylized medical IV stand carrying a soft, translucent, vinyl blood bag filled with deep crimson fluid.

export const meta = {
    id: 'hanging_blood_bag',
    name: 'Hanging Blood Bag',
    pack: 'hospital_clinic',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'luminaire_signage'],
    sceneTags: ['medical', 'hospital', 'clinic', 'blood', 'bag', 'iv', 'stand', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        fluidLevel: { type: 'number', group: 'proportion', default: 0.65, min: 0.15, max: 0.90, step: 0.05 },
        standHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.20, step: 0.10 },
        hasDualBags: { type: 'boolean', group: 'structure', default: false },
        isEmergencyRed: { type: 'boolean', group: 'style', default: true },
        glowIntensity: { type: 'number', group: 'style', default: 1.0, min: 0.0, max: 2.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard IV Transfusion', values: { fluidLevel: 0.65, standHeight: 1.85, hasDualBags: false, isEmergencyRed: true, glowIntensity: 1.0, nightMode: false } },
        compact_min: { label: 'Low Alert Stand', values: { fluidLevel: 0.20, standHeight: 1.50, hasDualBags: false, isEmergencyRed: false, glowIntensity: 0.4, nightMode: false } },
        grand_max: { label: 'Dual Trauma Infusion', values: { fluidLevel: 0.85, standHeight: 2.10, hasDualBags: true, isEmergencyRed: true, glowIntensity: 1.5, nightMode: false } },
        night_or_state: { label: 'Luminous ER Ward', values: { fluidLevel: 0.70, standHeight: 1.85, hasDualBags: true, isEmergencyRed: true, glowIntensity: 1.8, nightMode: true } },
        alt_silhouette: { label: 'Clinical Saline Pack', values: { fluidLevel: 0.50, standHeight: 1.70, hasDualBags: false, isEmergencyRed: false, glowIntensity: 0.5, nightMode: false } }
    },
    relatedAssets: ['clinical_defibrillator', 'operating_table', 'hazard_waste_bin', 'apothecary_relic_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fluidLevel = clamp(options.fluidLevel, 0.15, 0.90, 0.65);
    const standHeight = clamp(options.standHeight, 1.50, 2.20, 1.85);
    const hasDualBags = options.hasDualBags !== undefined ? Boolean(options.hasDualBags) : false;
    const isEmergencyRed = options.isEmergencyRed !== undefined ? Boolean(options.isEmergencyRed) : true;
    const glowIntensity = clamp(options.glowIntensity, 0.0, 2.0, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ fluidLevel, standHeight, hasDualBags, isEmergencyRed, glowIntensity, nightMode });

    const S = 1.0;
    const L = strictLayout({
        S,
        standHeight: standHeight * S,
        baseRadius: 0.26 * S,
        poleRadius: 0.014 * S,
        bagW: 0.13 * S,
        bagH: 0.22 * S,
        bagD: 0.045 * S,
        bloodColor: '#C93B4B',
        salineColor: '#30A5FF'
    });

    const activeColor = isEmergencyRed ? L.bloodColor : L.salineColor;
    const finalColor = resolveHex(activeColor, L.bloodColor);

    const matChrome = makeMat('mat_iv_chrome', 'metal_hardware', { color: '#D8E2EC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelRubber = makeMat('mat_iv_rubber', 'secondary_trim', { color: '#3A414A', roughness: 0.82, metalness: 0.04 });
    const matBagVinyl = makeMat('mat_iv_bag_vinyl', 'glass_clear', { color: '#EEF5FB', roughness: 0.38, metalness: 0.06, transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false });
    const matFluid = makeMat('mat_iv_fluid', 'emissive_core', {
        color: finalColor, roughness: 0.18, metalness: 0.08,
        emissive: finalColor, emissiveIntensity: nightMode ? 1.60 * glowIntensity : 0.40 * glowIntensity,
        dayEmissive: finalColor, dayEmissiveIntensity: 0.40 * glowIntensity, nightEmissive: finalColor, nightEmissiveIntensity: 1.60 * glowIntensity, nightUseAccent: true
    });
    const matTubes = makeMat('mat_iv_tubes', 'glass_clear', { color: '#EAF8FF', roughness: 0.32, metalness: 0.05, transparent: true, opacity: 0.65 });
    const matClamps = makeMat('mat_iv_clamps', 'primary_surface', { color: isEmergencyRed ? '#C93B4B' : '#56A846', roughness: 0.45, metalness: 0.05 });
    const matLabel = makeMat('mat_iv_label', 'decal_ui', { color: '#FFF6E5', roughness: 0.72, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const c = applied.isEmergencyRed ? '#C93B4B' : '#30A5FF';
        const hexVal = rHex(c, '#C93B4B');
        const intense = clamp(applied.glowIntensity, 0.0, 2.0, 1.0);

        if (matByName.mat_iv_fluid) {
            matByName.mat_iv_fluid.color.set(hexVal);
            setDayEmissive(matByName.mat_iv_fluid, hexVal, 0.40 * intense);
            setNightEmissive(matByName.mat_iv_fluid, hexVal, 1.60 * intense);
        }
        if (matByName.mat_iv_clamps) {
            matByName.mat_iv_clamps.color.set(applied.isEmergencyRed ? '#C93B4B' : '#56A846');
        }
    });

    const standBaseGroup = markNamedPart(K.makeGroup('iv_stand_caster_base'));
    animGroup.add(standBaseGroup);

    const centerHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.015 * S], [0.045 * S, 0.015 * S], [0.042 * S, 0.065 * S], [0.018 * S, 0.082 * S], [0, 0.082 * S]
    ], 12));
    const centerHub = makeMesh('iv_hub', centerHubGeo, matChrome);
    standBaseGroup.add(centerHub);
    centerHubGeo.dispose();

    const legPoints = [
        [0, 0.05 * S, 0],
        [0.08 * S, 0.048 * S, 0],
        [0.18 * S, 0.035 * S, 0],
        [L.baseRadius, 0.045 * S, 0]
    ];
    const legGeo = makeTaperedTube(legPoints.map(p => new THREE.Vector3(...p)), 0.014 * S, 12, 6, { profile: 'd_trim' });
    const wheelY = 0.02 * S;

    for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2.0;
        const c = Math.cos(angle);
        const s = Math.sin(angle);

        const legOffset = K.makeGroup(`iv_leg_offset_${i + 1}`);
        legOffset.rotation.y = -angle;
        standBaseGroup.add(legOffset);

        const legMesh = makeMesh(`iv_leg_${i + 1}`, legGeo, matChrome);
        legOffset.add(legMesh);

        const wheelForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.028 * S, 0.003 * S, 2, 2.0));
        const fork = makeMesh(`iv_wheel_fork_${i + 1}`, wheelForkGeo, matChrome);
        fork.position.set(L.baseRadius, -0.01 * S, 0);
        legOffset.add(fork);
        wheelForkGeo.dispose();

        const tireGeo = makeLatheProfile([
            [0, -0.014 * S], [0.016 * S, -0.014 * S], [0.020 * S, -0.008 * S], [0.020 * S, 0.008 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const tire = makeMesh(`iv_wheel_tire_${i + 1}`, tireGeo, matWheelRubber);
        tire.rotation.x = Math.PI / 2;
        tire.position.set(L.baseRadius, -0.025 * S, 0);
        legOffset.add(tire);
        tireGeo.dispose();
    }
    legGeo.dispose();

    standBaseGroup.position.y = wheelY + 0.025 * S;

    const polePoints = [
        [0, 0, 0],
        [0, L.standHeight - 0.25 * S, 0]
    ];
    const mainPoleGeo = makeTaperedTube(polePoints.map(p => new THREE.Vector3(...p)), L.poleRadius, 8, 6);
    const mainPole = makeMesh('iv_pole_base', mainPoleGeo, matChrome);
    mainPole.position.y = standBaseGroup.position.y + 0.07 * S;
    animGroup.add(mainPole);
    mainPoleGeo.dispose();

    const adjusterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.012 * S, 0], [0.025 * S, 0.005 * S], [0.025 * S, 0.035 * S], [0.012 * S, 0.040 * S]
    ], 10));
    const adjuster = makeMesh('iv_adjuster_screw', adjusterGeo, matClamps);
    adjuster.position.set(0, L.standHeight - 0.26 * S, 0.012 * S);
    mainPole.add(adjuster);
    adjusterGeo.dispose();

    const topPolePoints = [
        [0, L.standHeight - 0.27 * S, 0],
        [0, L.standHeight, 0]
    ];
    const topPoleGeo = makeTaperedTube(topPolePoints.map(p => new THREE.Vector3(...p)), L.poleRadius * 0.72, 8, 6);
    const topPole = makeMesh('iv_pole_top', topPoleGeo, matChrome);
    mainPole.add(topPole);
    topPoleGeo.dispose();

    const hookW = 0.11 * S;
    const hookY = L.standHeight - 0.01 * S;

    const hookPoints = [
        [-hookW, hookY - 0.02 * S, 0],
        [-hookW * 0.75, hookY + 0.01 * S, 0],
        [0, hookY, 0],
        [hookW * 0.75, hookY + 0.01 * S, 0],
        [hookW, hookY - 0.02 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPoints.map(p => new THREE.Vector3(...p)), 0.006 * S, 12, 6, { profile: 'round' });
    const hooks = makeMesh('iv_hook_assembly', hookGeo, matChrome);
    mainPole.add(hooks);
    hookGeo.dispose();

    const activeBags = hasDualBags ? 2 : 1;

    for (let b = 0; b < activeBags; b++) {
        const sgn = b === 0 ? -1 : 1;
        const bagGroup = K.makeGroup(`iv_bag_side_${b + 1}`);
        bagGroup.position.set(sgn * hookW * 0.88, hookY - L.bagH * 0.85, 0);
        mainPole.add(bagGroup);

        const hangerStrapPoints = [
            [0, L.bagH * 0.95, 0],
            [0, L.bagH * 0.45, 0]
        ];
        const hangerStrapGeo = makeTaperedTube(hangerStrapPoints.map(p => new THREE.Vector3(...p)), 0.003 * S, 8, 4, { profile: 'strap' });
        const hangerStrap = makeMesh(`iv_hanger_strap_${b + 1}`, hangerStrapGeo, matChrome);
        bagGroup.add(hangerStrap);
        hangerStrapGeo.dispose();

        const outerBagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.018 * S, { segments: 3, smoothness: 2.30, taper: 0.88, taperAnchor: 'bottom' });
        const outerBag = makeMesh(`iv_bag_casing_${b + 1}`, outerBagGeo, matBagVinyl, false);
        bagGroup.add(outerBag);
        outerBagGeo.dispose();

        const fluidH = L.bagH * fluidLevel;
        const fluidW = L.bagW * 0.92;
        const fluidD = L.bagD * 0.92;
        const fluidGeo = makeRoundedBox(fluidW, fluidH, fluidD, 0.015 * S, { segments: 3, smoothness: 2.15, taper: 0.90, taperAnchor: 'bottom' });
        const fluid = makeMesh(`iv_fluid_contents_${b + 1}`, fluidGeo, matFluid, false);
        fluid.position.y = -(L.bagH - fluidH) * 0.42;
        bagGroup.add(fluid);
        fluidGeo.dispose();

        const labelGeo = makeRoundedBox(L.bagW * 0.72, L.bagH * 0.42, 0.002 * S, 0.004 * S, 1, 2.0);
        const label = makeMesh(`iv_label_decal_${b + 1}`, labelGeo, matLabel, false);
        label.position.set(0, 0, L.bagD * 0.50 + 0.001 * S);
        bagGroup.add(label);
        labelGeo.dispose();

        const portCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]
        ], 8));
        const portCap1 = makeMesh(`iv_port_cap_${b + 1}_a`, portCapGeo, matClamps);
        portCap1.position.set(-L.bagW * 0.22, -L.bagH * 0.50 - 0.01 * S, 0);
        bagGroup.add(portCap1);

        const portCap2 = makeMesh(`iv_port_cap_${b + 1}_b`, portCapGeo, matChrome);
        portCap2.position.set(L.bagW * 0.22, -L.bagH * 0.50 - 0.01 * S, 0);
        bagGroup.add(portCap2);
        portCapGeo.dispose();

        const tubeA = bagGroup.position.clone().add(new THREE.Vector3(-L.bagW * 0.22, -L.bagH * 0.50 - 0.01 * S, 0));
        const tubeB = new THREE.Vector3(sgn * 0.04 * S, L.standHeight * 0.55, 0.05 * S);
        const tubeC = new THREE.Vector3(0, L.standHeight * 0.45, 0.10 * S);

        const tubePts = [
            tubeA,
            new THREE.Vector3(tubeA.x, tubeA.y - 0.15 * S, tubeA.z + 0.02 * S),
            new THREE.Vector3(tubeA.x + sgn * 0.05 * S, tubeA.y - 0.35 * S, tubeA.z + 0.06 * S),
            tubeB,
            tubeC
        ];
        const tubeGeo = makeTaperedTube(tubePts, 0.0045 * S, 16, 6);
        const tube = makeMesh(`iv_transfusion_tube_${b + 1}`, tubeGeo, matTubes, false);
        mainPole.add(tube);
        tubeGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.016 * S, 0.002 * S, 2, 2.0));
        const clampClip = makeMesh(`iv_tube_clamp_${b + 1}`, clipGeo, matClamps);
        clampClip.position.copy(tubePts[2]);
        mainPole.add(clampClip);
        clipGeo.dispose();
    }

    addSocket('iv_mount_top', animGroup, [0, L.standHeight + 0.01 * S, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_iv_stand_base', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}