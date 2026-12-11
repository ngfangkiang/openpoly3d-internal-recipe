// Asset: tattered_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (rigid-soft decoupled collar_clasp_pivot -> cape_pivot -> cape_1..3_bone + hem/ribbon)
// Silhouette: Weathered nomad tattered cloak with pauldron-aware collar arch, ragged hem & draped hood cowl

export const meta = {
    id: 'tattered_cloak',
    name: 'Tattered Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'cloth_physics', 'hood_drape'],
    sceneTags: ['cloak', 'cape', 'wearable', 'tattered', 'ranger', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ash_nomad',
            options: ['ash_nomad', 'moss_ranger', 'crimson_exile']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        cloakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ash Nomad',
            values: { colorway: 'ash_nomad', pauldronsTier: 1, cloakLength: 1.0, openAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Mantle',
            values: { colorway: 'ash_nomad', pauldronsTier: 1, cloakLength: 0.75, openAmount: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Warlord Exile',
            values: { colorway: 'crimson_exile', pauldronsTier: 3, cloakLength: 1.25, openAmount: 0.2, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Ranger',
            values: { colorway: 'moss_ranger', pauldronsTier: 2, cloakLength: 1.05, openAmount: 0.6, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Scout Wrap',
            values: { colorway: 'crimson_exile', pauldronsTier: 2, cloakLength: 0.85, openAmount: 0.4, hasRibbon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wanderer_hood', 'ranger_leather_quiver', 'weathered_travel_pack', 'iron_lantern_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ash_nomad', 'moss_ranger', 'crimson_exile'], 'ash_nomad');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const cloakLength = clamp(options.cloakLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cloakLength, openAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        ash_nomad: { cloth: '#525964', tatter: '#3E444E', leather: '#5A3A22', metal: '#B8C4D0', core: '#FF9E2C', sigil: '#D4A24C' },
        moss_ranger: { cloth: '#3B6E4E', tatter: '#2B4E38', leather: '#6E4726', metal: '#D4A24C', core: '#00E5FF', sigil: '#E2C285' },
        crimson_exile: { cloth: '#8E323D', tatter: '#5C222B', leather: '#472B19', metal: '#9AA5B1', core: '#FF3B6B', sigil: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ash_nomad;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfBase = clr.collarHalfW ?? (0.19 + pauldronsTier * 0.032);
    const archLiftBase = clr.shoulderArchLiftY ?? (0.035 + pauldronsTier * 0.016);
    const backClearBase = Math.max(0.042, clr.backClearZ ?? 0.048);

    const L = strictLayout({
        S,
        collarHalfW: collarHalfBase * S,
        archLiftY: archLiftBase * S,
        backClearZ: backClearBase * S,
        collarY: 0.02 * S,
        capeTopW: Math.max(0.42 * S, collarHalfBase * 2.08 * S),
        capeLen: 0.96 * S * cloakLength,
        capeThick: 0.016 * S,
        curveZ: (0.065 + openAmount * 0.14) * S,
        slopeZ: (0.045 + openAmount * 0.16) * S,
        mantleLen: 0.27 * S,
        rClasp: 0.030 * S,
        rRivet: 0.008 * S,
        rChain: 0.007 * S,
        rGem: 0.015 * S
    });

    const matCloth = makeMat('mat_cloak_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTatter = makeMat('mat_cloak_tatter', 'primary_surface', {
        color: pal.tatter, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_cloak_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_cloak_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matCore = makeMat('mat_cloak_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_cloak_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.sigil;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.28);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.moveTo(w * 0.34, h * 0.44);
        ctx.lineTo(w * 0.66, h * 0.44);
        ctx.stroke();

        ctx.fillStyle = pal.sigil;
        for (const [cx, cy] of [[0.22, 0.22], [0.78, 0.22], [0.22, 0.78], [0.78, 0.78]]) {
            ctx.beginPath();
            ctx.arc(w * cx, h * cy, w * 0.028, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.82, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ash_nomad;
        if (matByName.mat_cloak_cloth) matByName.mat_cloak_cloth.color.set(p.cloth);
        if (matByName.mat_cloak_tatter) matByName.mat_cloak_tatter.color.set(p.tatter);
        if (matByName.mat_cloak_leather) matByName.mat_cloak_leather.color.set(p.leather);
        if (matByName.mat_cloak_metal) matByName.mat_cloak_metal.color.set(p.metal);
        if (matByName.mat_cloak_core) {
            matByName.mat_cloak_core.color.set(p.core);
            setDayEmissive(matByName.mat_cloak_core, p.core, 0.18);
            setNightEmissive(matByName.mat_cloak_core, p.core, 1.45);
        }
    });

    // Rigid collar & shoulder clasp assembly
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'cape_collar', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const collarHost = makeOffsetGroup(collarClaspPivot, 'collar_state_offset', {
        rot: [openAmount * 0.05, 0, 0], pos: [0, 0, 0]
    });

    // Pauldron-clearing leather collar yoke (anatomical Left = -X, Right = +X in back-mount space)
    const yokePts = [
        [-L.collarHalfW * 0.96, -0.02 * S, -0.055 * S],
        [-L.collarHalfW * 0.86, L.archLiftY * 0.85, 0.005 * S],
        [-L.collarHalfW * 0.48, L.archLiftY * 1.05, L.backClearZ * 0.88],
        [0, L.archLiftY * 0.65, L.backClearZ * 1.05],
        [L.collarHalfW * 0.48, L.archLiftY * 1.05, L.backClearZ * 0.88],
        [L.collarHalfW * 0.86, L.archLiftY * 0.85, 0.005 * S],
        [L.collarHalfW * 0.96, -0.02 * S, -0.055 * S]
    ];
    collarHost.add(markNamedPart(makeMesh(
        'collar_yoke_arch',
        makeTaperedTube(yokePts, [0.024 * S, 0.032 * S, 0.034 * S, 0.036 * S, 0.034 * S, 0.032 * S, 0.024 * S], 18, 8, {
            profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0]
        }),
        matLeather
    )));

    const backPlate = makeMesh(
        'collar_back_reinforce',
        makeRoundedBox(L.collarHalfW * 1.18, 0.11 * S, 0.034 * S, 0.012 * S, 2, 2.4),
        matLeather
    );
    backPlate.position.set(0, L.archLiftY * 0.35 - 0.025 * S, L.backClearZ * 0.92);
    collarHost.add(markNamedPart(backPlate));

    // Draped upper shoulder mantle with weathered emblem
    const mantleMain = makeMesh(
        'mantle_back_drape',
        makeCurvedPatch(L.capeTopW * 1.04, L.mantleLen, 0.018 * S, 0.32, 0.16, { segX: 10, segY: 6 }),
        matTatter
    );
    mantleMain.position.set(0, L.archLiftY * 0.42 - L.mantleLen * 0.42, L.backClearZ + 0.024 * S);
    mantleMain.rotation.x = -0.14 - openAmount * 0.10;
    collarHost.add(markNamedPart(mantleMain));

    mountSurfaceDecal('cloak_emblem_decal', mantleMain, matEmblem, [0.15 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    // Asymmetric tattered shoulder pads & ragged mantle strips (Left = -X, Right = +X)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pad = makeMesh(
            `collar_shoulder_pad_${tag}`,
            makeCurvedPatch(0.15 * S, 0.17 * S, 0.016 * S, 0.42, 0.18, { segX: 6, segY: 5, oval: 0.35 }),
            idx === 0 ? matLeather : matTatter
        );
        pad.position.set(sgn * L.collarHalfW * 0.80, L.archLiftY * 0.72 - 0.03 * S, L.backClearZ * 0.48);
        pad.rotation.set(-0.18, sgn * 0.55, sgn * -0.28);
        collarHost.add(pad);

        const claspPlate = makeMesh(
            `clasp_brooch_${tag}`,
            makeRoundedBox(L.rClasp * 2.1, L.rClasp * 1.8, 0.018 * S, 0.007 * S, 2, 2.3),
            matMetal
        );
        claspPlate.position.set(sgn * L.collarHalfW * 0.72, L.archLiftY * 0.55 - 0.015 * S, L.backClearZ * 0.88 + 0.018 * S);
        claspPlate.rotation.y = sgn * 0.36;
        collarHost.add(markNamedPart(claspPlate));

        const claspRing = makeMesh(
            `clasp_ring_${tag}`,
            new THREE.TorusGeometry(L.rClasp * 0.58, L.rChain * 0.85, 6, 12),
            matMetal
        );
        claspRing.position.set(sgn * L.collarHalfW * 0.70, L.archLiftY * 0.52 - 0.025 * S, L.backClearZ * 0.94 + 0.026 * S);
        claspRing.rotation.y = sgn * 0.36;
        collarHost.add(claspRing);

        for (const rOff of [-0.014 * S, 0.014 * S]) {
            const riv = makeMesh(
                `clasp_rivet_${tag}_${rOff < 0 ? 'a' : 'b'}`,
                new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.010 * S, 6),
                matMetal
            );
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(
                sgn * L.collarHalfW * 0.72 + rOff,
                L.archLiftY * 0.55 - 0.015 * S + (rOff < 0 ? 0.010 * S : -0.010 * S),
                L.backClearZ * 0.88 + 0.027 * S
            );
            collarHost.add(riv);
        }

        const tatterStrip = makeMesh(
            `mantle_tatter_strip_${tag}`,
            makeTaperedTube([
                [sgn * L.collarHalfW * 0.64, L.archLiftY * 0.20 - 0.14 * S, L.backClearZ + 0.032 * S],
                [sgn * L.collarHalfW * 0.72, L.archLiftY * 0.20 - 0.24 * S, L.backClearZ + 0.048 * S + openAmount * 0.03 * S],
                [sgn * L.collarHalfW * 0.76, L.archLiftY * 0.20 - 0.33 * S, L.backClearZ + 0.064 * S + openAmount * 0.05 * S]
            ], [0.032 * S, 0.022 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1] }),
            matCloth
        );
        collarHost.add(tatterStrip);
    }

    // Center sagging clasp chain across upper back yoke
    const chainPts = [
        [-L.collarHalfW * 0.68, L.archLiftY * 0.50 - 0.025 * S, L.backClearZ * 0.94 + 0.024 * S],
        [-L.collarHalfW * 0.32, L.archLiftY * 0.28 - 0.068 * S, L.backClearZ + 0.036 * S],
        [0, L.archLiftY * 0.20 - 0.082 * S, L.backClearZ + 0.042 * S],
        [L.collarHalfW * 0.32, L.archLiftY * 0.28 - 0.068 * S, L.backClearZ + 0.036 * S],
        [L.collarHalfW * 0.68, L.archLiftY * 0.50 - 0.025 * S, L.backClearZ * 0.94 + 0.024 * S]
    ];
    collarHost.add(markNamedPart(makeMesh(
        'clasp_chain_arc',
        makeTaperedTube(chainPts, L.rChain, 14, 6),
        matMetal
    )));

    // Asymmetric patchwork leather repair patches & stitched binding straps on mantle
    const patchL = makeMesh('mantle_patch_l', makeRoundedBox(0.085 * S, 0.065 * S, 0.012 * S, 0.005 * S, 2, 2.3), matLeather);
    patchL.position.set(-L.collarHalfW * 0.44, L.archLiftY * 0.25 - 0.12 * S, L.backClearZ + 0.038 * S);
    patchL.rotation.set(-0.14, -0.22, 0.14);
    const patchR = makeMesh('mantle_patch_r', makeRoundedBox(0.068 * S, 0.052 * S, 0.012 * S, 0.005 * S, 2, 2.3), matCloth);
    patchR.position.set(L.collarHalfW * 0.38, L.archLiftY * 0.25 - 0.15 * S, L.backClearZ + 0.040 * S);
    patchR.rotation.set(-0.14, 0.18, -0.18);
    collarHost.add(patchL, patchR);

    for (const [sIdx, sx] of [-0.07 * S, 0.07 * S].entries()) {
        const strap = makeMesh(
            `collar_bind_strap_${sIdx + 1}`,
            makeRoundedBox(0.022 * S, 0.095 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matLeather
        );
        strap.position.set(sx, L.archLiftY * 0.48 - 0.02 * S, L.backClearZ + 0.026 * S);
        strap.rotation.z = (sIdx === 0 ? 1 : -1) * (0.08 + (rand() - 0.5) * 0.04);
        collarHost.add(strap);
    }

    // Center ragged mantle tail
    const centerTatter = makeMesh(
        'mantle_center_tatter',
        makeTaperedTube([
            [0.02 * S, L.archLiftY * 0.22 - 0.15 * S, L.backClearZ + 0.036 * S],
            [0.01 * S, L.archLiftY * 0.22 - 0.26 * S, L.backClearZ + 0.056 * S + openAmount * 0.03 * S],
            [-0.01 * S, L.archLiftY * 0.22 - 0.35 * S, L.backClearZ + 0.074 * S + openAmount * 0.05 * S]
        ], [0.038 * S, 0.024 * S, 0.007 * S], 8, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1] }),
        matTatter
    );
    collarHost.add(centerTatter);

    // Optional collapsed draped hood cowl + asymmetric frayed ribbon & talisman (structure knob)
    if (hasRibbon) {
        const hoodPts = [
            [-L.collarHalfW * 0.52, L.archLiftY * 0.92, L.backClearZ * 0.68],
            [-L.collarHalfW * 0.34, L.archLiftY * 1.18 + 0.02 * S, L.backClearZ + 0.068 * S],
            [0, L.archLiftY * 0.95 + 0.01 * S, L.backClearZ + 0.105 * S],
            [L.collarHalfW * 0.34, L.archLiftY * 1.18 + 0.02 * S, L.backClearZ + 0.068 * S],
            [L.collarHalfW * 0.52, L.archLiftY * 0.92, L.backClearZ * 0.68]
        ];
        collarHost.add(markNamedPart(makeMesh(
            'hood_draped_cowl',
            makeTaperedTube(hoodPts, [0.032 * S, 0.056 * S, 0.068 * S, 0.056 * S, 0.032 * S], 14, 8, {
                profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
            }),
            matCloth
        )));

        const hoodFold = makeMesh(
            'hood_inner_fold',
            makeTaperedTube([
                [-L.collarHalfW * 0.36, L.archLiftY * 0.85, L.backClearZ + 0.036 * S],
                [0, L.archLiftY * 0.72, L.backClearZ + 0.088 * S],
                [L.collarHalfW * 0.36, L.archLiftY * 0.85, L.backClearZ + 0.036 * S]
            ], [0.024 * S, 0.040 * S, 0.024 * S], 10, 8),
            matTatter
        );
        collarHost.add(hoodFold);

        // Asymmetric frayed ribbon on anatomical Left (-X)
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [
            -L.collarHalfW * 0.70, L.archLiftY * 0.48 - 0.03 * S, L.backClearZ * 0.94 + 0.022 * S
        ], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] }
        }));
        const ribbonRig = makeSkinnedTube('ribbon_l_strip', [
            [0, 0.012 * S, 0],
            [-0.035 * S, -0.14 * S, 0.045 * S + openAmount * 0.04 * S],
            [-0.065 * S, -0.30 * S, 0.085 * S + openAmount * 0.08 * S],
            [-0.088 * S, -0.46 * S, 0.115 * S + openAmount * 0.12 * S]
        ], [0.026 * S, 0.022 * S, 0.017 * S, 0.008 * S], matTatter, {
            boneCount: 3, bonePrefix: 'ribbon_l_', parent: ribbonPivot, pinRoot: true,
            tubularSeg: 12, radialSeg: 6, profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
        });
        ribbonRig.mesh.receiveShadow = false;
        for (const b of ribbonRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] } });
        }

        // Small weathered relic charm at ribbon tip
        const charmBezel = makeMesh('ribbon_charm_bezel', makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
        charmBezel.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        const charmGem = makeMesh('ribbon_charm_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
        charmGem.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2] + 0.008 * S);
        ribbonRig.tipBone.add(charmBezel, charmGem);
    }

    // Main skinned tattered cloak body (embedded >= 0.018 m inside collar yoke)
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [
        0, L.archLiftY * 0.40 - 0.015 * S, L.backClearZ + 0.004 * S
    ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeLen, L.capeThick, {
        segX: 12,
        segY: 14,
        topWidthRatio: 1.0,
        bottomWidthRatio: 1.46,
        curveZ: L.curveZ,
        slopeZ: L.slopeZ,
        wrapCurvX: 0.75 / S,
        pleatAmp: 0.018 * S,
        pleatCount: 4,
        centered: false
    });

    // Deterministically carve ragged tattered notches along lower 32% of hem
    const posAttr = capeGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        const vz = posAttr.getZ(i);
        const downFrac = clamp(-vy / L.capeLen, 0, 1, 0);
        if (downFrac > 0.68) {
            const tHem = (downFrac - 0.68) / 0.32;
            const normX = clamp(vx / (L.capeTopW * 0.75), -1, 1, 0);
            const raggedWave = Math.sin(normX * Math.PI * 3.5 + 0.4) * 0.55
                + Math.cos(normX * Math.PI * 7.0 - 0.6) * 0.45;
            const tearLift = Math.max(0, raggedWave) * 0.14 * L.capeLen * tHem * tHem;
            const swallowDrop = Math.min(0, raggedWave) * 0.05 * L.capeLen * tHem;
            posAttr.setY(i, vy + tearLift + swallowDrop);
            posAttr.setZ(i, vz + Math.abs(raggedWave) * 0.016 * S * tHem);
        }
    }
    posAttr.needsUpdate = true;

    const capeRig = bindAutoSkinByAxis('cape_main_sheet', capeGeo, matCloth, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const b of capeRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Bifurcated ragged hem corners under cape_2_bone (anatomical Left = -X, Right = +X)
    const hemParentBone = capeRig.bones[1] || capeRig.bones[0];
    const hemDropY = -L.capeLen * 0.28;
    const hemOutZ = L.curveZ * 0.45 + L.slopeZ * 0.45;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${tag}_bone`, hemParentBone, [
            sgn * L.capeTopW * 0.50, hemDropY, hemOutZ
        ], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] }
        }));

        const lappet = makeMesh(
            `cape_hem_${tag}_lappet`,
            makeTaperedTube([
                [0, 0.04 * S, -0.008 * S],
                [sgn * 0.042 * S, -0.12 * S, 0.028 * S + openAmount * 0.04 * S],
                [sgn * 0.072 * S, -0.25 * S, 0.056 * S + openAmount * 0.07 * S]
            ], [0.064 * S, 0.042 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1] }),
            matTatter
        );
        const frayTail = makeMesh(
            `cape_hem_${tag}_fray`,
            makeTaperedTube([
                [-sgn * 0.025 * S, 0.02 * S, -0.004 * S],
                [-sgn * 0.012 * S, -0.10 * S, 0.024 * S + openAmount * 0.03 * S],
                [sgn * 0.008 * S, -0.21 * S, 0.048 * S + openAmount * 0.06 * S]
            ], [0.034 * S, 0.020 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1] }),
            matCloth
        );
        hemBone.add(lappet, frayTail);
    }

    // Standard back-mount socket & analytical equipment colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_yoke',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, L.archLiftY * 0.5, L.backClearZ * 0.65],
        halfExtents: [L.collarHalfW * 1.02, 0.10 * S, 0.08 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_upper',
        type: 'box',
        parentNode: capePivot,
        center: [0, -L.capeLen * 0.28, L.curveZ * 0.45 + 0.02 * S],
        halfExtents: [L.capeTopW * 0.56, L.capeLen * 0.28, 0.06 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_lower',
        type: 'box',
        parentNode: hemParentBone,
        center: [0, -L.capeLen * 0.24, L.slopeZ * 0.35 + 0.03 * S],
        rot: [-0.12 - openAmount * 0.14, 0, 0],
        halfExtents: [L.capeTopW * 0.68, L.capeLen * 0.26, 0.07 * S],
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
        rigMetrics: {}
    });
}