// Asset: heresy_shadow_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Rigid-soft decoupled dark-fantasy gothic cloak with pauldron-aware collar arch, skinned cape + hem tails & asymmetric reliquary.

export const meta = {
    id: 'heresy_shadow_cloak',
    name: 'Heresy Shadow Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'cloth_drape', 'occult_relic'],
    sceneTags: ['cape', 'cloak', 'wearable', 'dark_fantasy', 'heresy', 'shadow', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_heresy', options: ['abyssal_heresy', 'crimson_inquisitor', 'ash_penitent'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        cloakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        drapeAngle: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Heresy', values: { colorway: 'abyssal_heresy', pauldronsTier: 2, cloakLength: 1.0, drapeAngle: 0.15, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Penitent Short', values: { colorway: 'ash_penitent', pauldronsTier: 1, cloakLength: 0.75, drapeAngle: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Inquisitor', values: { colorway: 'crimson_inquisitor', pauldronsTier: 3, cloakLength: 1.25, drapeAngle: 0.3, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ritual', values: { colorway: 'abyssal_heresy', pauldronsTier: 2, cloakLength: 1.1, drapeAngle: 0.45, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Windswept Mantle', values: { colorway: 'crimson_inquisitor', pauldronsTier: 1, cloakLength: 1.15, drapeAngle: 0.6, hasRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heresy_shadow_hood', 'inquisitor_censer_staff', 'obsidian_oath_lantern', 'gothic_iron_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_heresy', 'crimson_inquisitor', 'ash_penitent'], 'abyssal_heresy');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const cloakLength = clamp(options.cloakLength, 0.75, 1.25, 1.0);
    const drapeAngle = clamp(options.drapeAngle, 0.0, 1.0, 0.15);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cloakLength, drapeAngle, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        abyssal_heresy: { main: '#262133', trim: '#4C224A', leather: '#3B282A', metal: '#4A4F5C', accent: '#A855F7' },
        crimson_inquisitor: { main: '#361922', trim: '#8B2635', leather: '#3D261C', metal: '#B8934A', accent: '#FF3B6B' },
        ash_penitent: { main: '#353842', trim: '#5A5E6B', leather: '#4A3A2E', metal: '#8C96A4', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_heresy;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfW = Math.max(0.22 * S, (clr.collarHalfW || 0.24) * S);
    const shoulderArchLiftY = Math.max(0.055 * S, (clr.shoulderArchLiftY || 0.065) * S);
    const backClearZ = Math.max(0.052 * S, (clr.backClearZ || 0.055) * S);
    const capeLen = 0.96 * S * cloakLength;
    const capeTopW = collarHalfW * 1.72;
    const capeCurveZ = (0.06 + drapeAngle * 0.18) * S;
    const capeSlopeZ = (0.045 + drapeAngle * 0.16) * S;
    const pleatAmp = (0.018 + drapeAngle * 0.012) * S;

    const L = strictLayout({
        S,
        collarHalfW,
        shoulderArchLiftY,
        backClearZ,
        collarY: 0.02 * S,
        capeLen,
        capeTopW,
        capeCurveZ,
        capeSlopeZ,
        pleatAmp,
        mantleLen: 0.34 * S * (0.85 + 0.15 * cloakLength),
        rRivet: 0.012 * S,
        rStud: 0.018 * S
    });

    const matCloakMain = makeMat('mat_cloak_main', 'cloth_accent', {
        color: pal.main, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide, aoMode: 'cool'
    });
    const matCloakTrim = makeMat('mat_cloak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04,
        microKind: 'cloth_fold', side: THREE.DoubleSide, aoMode: 'cool'
    });
    const matLeather = makeMat('mat_leather_harness', 'primary_surface', {
        color: pal.leather, roughness: 0.70, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_heresy_core', 'emissive_core', {
        color: pal.accent, roughness: 0.12, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_heresy_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181422';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rOut = i % 2 === 0 ? rad * 0.84 : rad * 0.42;
            const px = cx + Math.cos(a) * rOut;
            const py = cy + Math.sin(a) * rOut;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.14,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_heresy;
        if (matByName.mat_cloak_main) matByName.mat_cloak_main.color.set(p.main);
        if (matByName.mat_cloak_trim) matByName.mat_cloak_trim.color.set(p.trim);
        if (matByName.mat_leather_harness) matByName.mat_leather_harness.color.set(p.leather);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.metal);
        if (matByName.mat_heresy_core) {
            matByName.mat_heresy_core.color.set(p.accent);
            setDayEmissive(matByName.mat_heresy_core, p.accent, 0.28);
            setNightEmissive(matByName.mat_heresy_core, p.accent, 1.45);
        }
        if (matByName.mat_heresy_sigil_decal) {
            setDayEmissive(matByName.mat_heresy_sigil_decal, p.accent, 0.22);
            setNightEmissive(matByName.mat_heresy_sigil_decal, p.accent, 1.25);
        }
    });

    // Rigid collar & upper-mantle root (local -X = anatomical Left, +X = anatomical Right)
    const collarPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ], {
        role: 'cape_collar', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    // Back mounting plate & inner pad bridging to z = 0
    const mountPad = makeMesh('collar_mount_pad', makeRoundedBox(0.18 * S, 0.16 * S, 0.032 * S, 0.010 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, -0.02 * S, -L.backClearZ + 0.024 * S);
    const backHarnessBridge = makeMesh('collar_back_bridge', makeRoundedBox(0.20 * S, 0.14 * S, L.backClearZ * 0.95, 0.014 * S, 2, 2.4), matLeather);
    backHarnessBridge.position.set(0, -0.01 * S, -L.backClearZ * 0.35);
    collarPivot.add(mountPad, backHarnessBridge);

    // Sculpted pauldron-clearing leather collar arch
    const archPts = [
        [-L.collarHalfW * 0.98, -0.025 * S, -0.045 * S],
        [-L.collarHalfW * 0.72, L.shoulderArchLiftY * 0.78, 0.006 * S],
        [-L.collarHalfW * 0.34, L.shoulderArchLiftY * 1.05, 0.030 * S],
        [0, L.shoulderArchLiftY * 0.92, 0.038 * S],
        [L.collarHalfW * 0.34, L.shoulderArchLiftY * 1.05, 0.030 * S],
        [L.collarHalfW * 0.72, L.shoulderArchLiftY * 0.78, 0.006 * S],
        [L.collarHalfW * 0.98, -0.025 * S, -0.045 * S]
    ];
    const collarArch = markNamedPart(makeMesh('collar_arch_roll', makeTaperedTube(archPts, [0.024 * S, 0.032 * S, 0.036 * S, 0.034 * S, 0.036 * S, 0.032 * S, 0.024 * S], 18, 10, { profile: 'round' }), matLeather));
    collarPivot.add(collarArch);

    // Iron outer piping along collar arch
    const pipePts = archPts.map(([x, y, z]) => [x * 1.01, y + 0.016 * S, z + 0.018 * S]);
    collarPivot.add(makeMesh('collar_iron_trim', makeTaperedTube(pipePts, [0.010 * S, 0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.010 * S], 16, 8), matMetal));

    // Upturned gothic standing shadow collar wings (L = -X, R = +X)
    const collarWingProfile = [
        [0, 0], [0.16 * S, 0.015 * S], [0.22 * S, 0.14 * S],
        [0.14 * S, 0.22 * S], [0.04 * S, 0.17 * S], [0, 0.08 * S]
    ];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = sgn < 0 ? 'l' : 'r';
        const wingGeo = makeBeveledExtrude(collarWingProfile, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const wingMesh = markNamedPart(makeMesh(`collar_wing_${side}`, wingGeo, matCloakTrim));
        wingMesh.position.set(sgn * 0.03 * S, L.shoulderArchLiftY * 0.62, 0.032 * S);
        wingMesh.rotation.set(0.28, sgn < 0 ? Math.PI - 0.32 : 0.32, sgn * -0.14);
        collarPivot.add(wingMesh);

        // Pauldron-clearing curved shoulder yoke plate
        const yokePlate = markNamedPart(makeMesh(
            `mantle_shoulder_plate_${side}`,
            makeCurvedPatch(0.17 * S, 0.15 * S, 0.018 * S, 0.45, 0.35, { segX: 8, segY: 6, oval: 0.35 }),
            matLeather
        ));
        yokePlate.position.set(sgn * L.collarHalfW * 0.66, L.shoulderArchLiftY * 0.44, 0.022 * S);
        yokePlate.rotation.set(-0.22, sgn * 0.48, sgn * -0.26);
        collarPivot.add(yokePlate);

        // Twin chunky gothic rivets per shoulder plate
        for (const rOff of [-0.042 * S, 0.042 * S]) {
            const stud = makeMesh(
                `shoulder_stud_${side}_${idx}_${rOff > 0 ? 'a' : 'b'}`,
                makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.010 * S], [0, 0.018 * S]], 8),
                matMetal
            );
            stud.position.set(sgn * L.collarHalfW * 0.68 + rOff * 0.5, L.shoulderArchLiftY * 0.48 + rOff * 0.35, 0.044 * S);
            stud.rotation.set(Math.PI * 0.42, 0, sgn * -0.35);
            collarPivot.add(stud);
        }

        // Shoulder clasp buckle
        const clasp = markNamedPart(makeMesh(`shoulder_clasp_${side}`, makeRoundedBox(0.072 * S, 0.082 * S, 0.030 * S, 0.012 * S, 2, 2.4), matMetal));
        clasp.position.set(sgn * L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.25, 0.034 * S);
        clasp.rotation.set(0.08, sgn * 0.38, sgn * -0.18);
        collarPivot.add(clasp);
    }

    // Gothic collar crest spikes (3 stylized iron finials)
    for (const [sIdx, xFrac] of [-0.36, 0, 0.36].entries()) {
        const spikeH = (xFrac === 0 ? 0.135 : 0.105) * S;
        const tilt = xFrac * 0.45 + (rand() - 0.5) * 0.05;
        const spike = makeMesh(
            `collar_spire_${sIdx}`,
            makeTaperedTube([[0, 0, 0], [xFrac * 0.03 * S, spikeH, 0.025 * S]], [0.015 * S, 0.003 * S], 8, 6),
            matMetal
        );
        spike.position.set(xFrac * L.collarHalfW, L.shoulderArchLiftY * 0.94, 0.034 * S);
        spike.rotation.z = -tilt;
        collarPivot.add(spike);
    }

    // Recessed back heresy medallion + glowing occult sigil decal (facing +Z)
    const backMedallion = markNamedPart(makeMesh(
        'heresy_back_medallion',
        makeRecessedPanel(0.18 * S, 0.18 * S, 0.036 * S, 0.022 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' }),
        matMetal
    ));
    backMedallion.position.set(0, -0.055 * S, 0.052 * S);
    backMedallion.rotation.z = Math.PI * 0.25;
    collarPivot.add(backMedallion);

    mountSurfaceDecal('heresy_sigil_decal', backMedallion, matSigilDecal, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.0045
    });

    // Draped iron mantle chain sweeping across upper back
    const chainPts = [
        [-L.collarHalfW * 0.74, L.shoulderArchLiftY * 0.22, 0.044 * S],
        [-L.collarHalfW * 0.36, -0.04 * S, 0.068 * S],
        [0, -0.08 * S, 0.076 * S],
        [L.collarHalfW * 0.36, -0.04 * S, 0.068 * S],
        [L.collarHalfW * 0.74, L.shoulderArchLiftY * 0.22, 0.044 * S]
    ];
    collarPivot.add(markNamedPart(makeMesh('mantle_chain_core', makeTaperedTube(chainPts, 0.007 * S, 16, 6), matMetal)));
    for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const cx = (t - 0.5) * L.collarHalfW * 1.38;
        const cy = L.shoulderArchLiftY * 0.22 - Math.sin(t * Math.PI) * 0.11 * S;
        const cz = 0.046 * S + Math.sin(t * Math.PI) * 0.032 * S;
        const link = makeMesh(`mantle_chain_link_${i}`, new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 10), matMetal);
        link.position.set(cx, cy, cz);
        link.rotation.set(i % 2 === 0 ? 0.45 : -0.35, 0.25, (t - 0.5) * 0.55);
        collarPivot.add(link);
    }

    // Macro Asymmetry (Anatomical Right = +X local): Heresy Reliquary Core
    const reliquaryBase = markNamedPart(makeMesh(
        'reliquary_bezel_r',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.014 * S], [0.034 * S, 0.024 * S], [0, 0.024 * S]], 10),
        matMetal
    ));
    reliquaryBase.position.set(L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.26, 0.048 * S);
    reliquaryBase.rotation.set(Math.PI * 0.5, 0, -0.35);
    collarPivot.add(reliquaryBase);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarPivot, [L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.26, 0.072 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('heresy_reliquary_gem', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matCore, false));

    // Rigid upper shadow mantle capelet (stepped +0.018*S proud of main cloak to prevent Z-fighting)
    const mantleGeo = makeSubdividedSheet(L.capeTopW * 1.06, L.mantleLen, 0.014 * S, {
        segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 1.32,
        curveZ: (0.045 + drapeAngle * 0.08) * S, slopeZ: (0.04 + drapeAngle * 0.08) * S,
        wrapCurvX: 0.45, pleatAmp: 0.014 * S, pleatCount: 6, centered: false
    });
    const upperMantle = markNamedPart(makeMesh('shadow_upper_mantle', mantleGeo, matCloakTrim));
    upperMantle.position.set(0, -0.015 * S, 0.044 * S);
    upperMantle.receiveShadow = false;
    collarPivot.add(upperMantle);

    // Skinned main shadow cloak root (embedded >= 0.015m inside collar arch)
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarPivot, [0, -0.015 * S, 0.022 * S], {
        role: 'cape_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const mainSheetGeo = makeSubdividedSheet(L.capeTopW, L.capeLen, 0.014 * S, {
        segX: 12, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 1.54,
        curveZ: L.capeCurveZ, slopeZ: L.capeSlopeZ,
        wrapCurvX: 0.55, pleatAmp: L.pleatAmp, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('shadow_cloak_main', mainSheetGeo, matCloakMain, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true,
        parent: capePivot, shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Bifurcated gothic swallowtail hem corners under cape_2_bone (L = -X, R = +X)
    const hemParentBone = capeRig.bones[1] || capeRig.bones[0];
    const hemTailProfile = [
        [-0.065 * S, 0], [0.065 * S, 0], [0.048 * S, -0.14 * S],
        [0, -0.24 * S], [-0.048 * S, -0.14 * S]
    ];
    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';
        const hemBone = markNamedPart(makeBonePivot(
            `cape_hem_${side}_bone`,
            hemParentBone,
            [sgn * L.capeTopW * 0.56, -L.capeLen * 0.34, L.capeSlopeZ * 0.38 + 0.018 * S],
            { role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] } }
        ));
        const tailMesh = makeMesh(
            `cloak_hem_tail_${side}`,
            makeBeveledExtrude(hemTailProfile, 0.012 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
            matCloakTrim
        );
        tailMesh.rotation.y = sgn * -0.18;
        const hemWeight = makeMesh(
            `cloak_hem_weight_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)),
            matMetal
        );
        hemWeight.position.set(0, -0.23 * S, 0.004 * S);
        hemBone.add(tailMesh, hemWeight);
    }

    // Optional asymmetric skinned heresy oath-ribbon on anatomical Left (-X local)
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarPivot, [-L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.14, 0.048 * S], {
            role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 65], z: [-30, 30] }
        }));
        const sealRing = makeMesh(
            'ribbon_seal_clasp',
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.010 * S], [0, 0.014 * S]], 8),
            matMetal
        );
        sealRing.rotation.x = Math.PI * 0.5;
        ribbonPivot.add(sealRing);

        const ribLen = 0.56 * S * (0.85 + 0.15 * cloakLength);
        const ribPts = [
            [0, 0, 0],
            [-0.035 * S, -ribLen * 0.32, (0.045 + drapeAngle * 0.08) * S],
            [-0.068 * S, -ribLen * 0.68, (0.095 + drapeAngle * 0.14) * S],
            [-0.092 * S, -ribLen, (0.145 + drapeAngle * 0.18) * S]
        ];
        const ribRig = makeSkinnedTube('heresy_oath_ribbon', ribPts, [0.024 * S, 0.030 * S, 0.026 * S, 0.012 * S], matCloakTrim, {
            boneCount: 3, bonePrefix: 'ribbon', parent: ribbonPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 6
        });
        ribRig.mesh.receiveShadow = false;
        for (const rBone of ribRig.bones) {
            registerJoint(rBone, {
                role: 'cloth_ribbon_seg', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-15, 65], z: [-30, 30] }
            });
        }
        const tipCharm = makeMesh('ribbon_tip_charm', makeRoundedBox(0.026 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.4), matMetal);
        tipCharm.position.set(...ribRig.tipLocalPos);
        ribRig.tipBone.add(tipCharm);
    }

    // Standard blind-plug sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('shoulder_charm_l', collarPivot, [-L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.35, 0.056 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical equipment colliders
    addCollider({
        name: 'col_collar_mantle', type: 'box', parentNode: collarPivot,
        center: [0, L.shoulderArchLiftY * 0.35, 0.02 * S],
        halfExtents: [L.collarHalfW * 1.02, 0.14 * S, 0.08 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeLen * 0.24, L.capeSlopeZ * 0.25],
        halfExtents: [L.capeTopW * 0.56, L.capeLen * 0.25, 0.065 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_lower', type: 'box', parentNode: capeRig.bones[1] || capeRig.bones[0],
        center: [0, -L.capeLen * 0.26, L.capeSlopeZ * 0.35],
        halfExtents: [L.capeTopW * 0.72, L.capeLen * 0.28, 0.075 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            capeLength: Number(L.capeLen.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4))
        }
    });
}