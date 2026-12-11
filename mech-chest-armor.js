// Asset: mech_chest_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated sci-fi mech chestplate with hinged reactor hatch, spinning energy core,
// Z-hinged shoulder pauldrons, asymmetric tactical sensor rig, and dorsal vernier thrusters.

export const meta = {
    id: 'mech_chest_armor',
    name: 'Aegis Mech Chest Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_reactor_hatch', 'hinged_pauldrons'],
    sceneTags: ['mech', 'armor', 'chestplate', 'scifi', 'wearable', 'exosuit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'stealth_obsidian', 'hazard_amber'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderRig: { type: 'boolean', group: 'structure', default: true },
        hasBackThrusters: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vanguard Hero', values: { colorway: 'vanguard_white', pauldronsTier: 2, scale: 1.0, hasShoulderRig: true, hasBackThrusters: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Recon Light', values: { colorway: 'stealth_obsidian', pauldronsTier: 1, scale: 0.9, hasShoulderRig: false, hasBackThrusters: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Juggernaut', values: { colorway: 'hazard_amber', pauldronsTier: 3, scale: 1.15, hasShoulderRig: true, hasBackThrusters: true, openAmount: 0.25, nightMode: false } },
        night_or_state: { label: 'Reactor Overdrive', values: { colorway: 'stealth_obsidian', pauldronsTier: 2, scale: 1.0, hasShoulderRig: true, hasBackThrusters: false, openAmount: 0.75, nightMode: true } },
        alt_silhouette: { label: 'Assault Breacher', values: { colorway: 'hazard_amber', pauldronsTier: 3, scale: 1.0, hasShoulderRig: false, hasBackThrusters: true, openAmount: 0.0, nightMode: false } }
    },
    relatedAssets: ['mech_tactical_helm', 'mech_thruster_wings', 'mech_power_gauntlets', 'cyber_plasma_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'stealth_obsidian', 'hazard_amber'], 'vanguard_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasShoulderRig = options.hasShoulderRig !== undefined ? Boolean(options.hasShoulderRig) : true;
    const hasBackThrusters = options.hasBackThrusters !== undefined ? Boolean(options.hasBackThrusters) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, hasShoulderRig, hasBackThrusters, openAmount, nightMode });

    const PALETTES = {
        vanguard_white: { primary: '#E8EEF5', trim: '#2F6FD6', frame: '#3A414A', brass: '#D4A24C', core: '#00E5FF', code: 'AEGIS-01' },
        stealth_obsidian: { primary: '#3A414A', trim: '#C93B4B', frame: '#232830', brass: '#B8C4D0', core: '#FF3B6B', code: 'SPEC-07' },
        hazard_amber: { primary: '#E09A2B', trim: '#3A414A', frame: '#2E333B', brass: '#B8C4D0', core: '#FF9E2C', code: 'TITAN-04' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const pauldronScale = 0.78 + pauldronsTier * 0.14;
    const L = strictLayout({
        S,
        torsoH: 0.44 * S,
        torsoShiftY: -0.22 * S,
        chestRx: Math.max(0.185 * S, (clr.torsoHalfW || 0.19) * S * 0.96),
        chestRz: Math.max(0.135 * S, (clr.torsoDepth || 0.25) * S * 0.54),
        collarHalfW: Math.max(0.125 * S, (clr.collarHalfW || 0.13) * S * 0.62),
        bayW: 0.145 * S,
        bayH: 0.145 * S,
        bayY: 0.055 * S,
        bayZ: 0.182 * S,
        bayDepth: 0.044 * S,
        pecW: 0.145 * S,
        pecH: 0.155 * S,
        pecD: 0.052 * S,
        pecX: 0.128 * S,
        pecY: 0.072 * S,
        pecZ: 0.168 * S,
        shoulderHingeX: Math.max(0.225 * S, (clr.collarHalfW || 0.22) * S * 1.04),
        shoulderHingeY: 0.155 * S,
        pauldronW: 0.165 * S * pauldronScale,
        pauldronH: 0.135 * S * pauldronScale,
        pauldronD: 0.215 * S * pauldronScale,
        backPlateZ: -0.175 * S,
        backMountZ: 0.215 * S,
        rCore: 0.042 * S,
        rNozzle: 0.044 * S,
        rRivet: 0.0085 * S,
        rSensor: 0.022 * S,
        pauldronsTier,
        hasShoulderRig: hasShoulderRig ? 1 : 0,
        hasBackThrusters: hasBackThrusters ? 1 : 0
    });

    const matPrimary = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.12, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_armor_frame', 'cloth_accent', {
        color: pal.frame, roughness: 0.78, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_armor_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_armor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_armor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_armor_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalHatch = makeCanvasDecal('decal_reactor_hatch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.14);
        ctx.lineTo(w * 0.82, h * 0.14);
        ctx.lineTo(w * 0.90, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.88);
        ctx.lineTo(w * 0.10, h * 0.50);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#2F6FD6';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.46, w * 0.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.50, h * 0.47, w * 0.30);
    }, { size: 256, roughness: 0.38, metalness: 0.12 });

    const matDecalStencil = makeCanvasDecal('decal_unit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(w * 0.06, h * 0.22, w * 0.88, h * 0.56);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.06, h * 0.22, w * 0.12, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.55, h * 0.51, w * 0.68);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_frame) matByName.mat_armor_frame.color.set(p.frame);
        if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
        if (matByName.mat_armor_core) {
            matByName.mat_armor_core.color.set(p.core);
            setDayEmissive(matByName.mat_armor_core, p.core, 0.28);
            setNightEmissive(matByName.mat_armor_core, p.core, 1.45);
        }
    });

    // ---- 1. Primary Conformed Under-Chassis & Outer Cuirass ----
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: roleProfile.hostBuildWidth,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.82,
        hipFlare: 0.94
    });

    const underShell = markNamedPart(makeMesh(
        'cuirass_underframe',
        makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, {
            clearance: 0.012 * S, thickness: 0.018 * S, isArmorPlate: false
        }),
        matFrame
    ));
    underShell.position.y = L.torsoShiftY;
    animGroup.add(underShell);

    const outerCuirass = markNamedPart(makeMesh(
        'cuirass_outer_shell',
        makeConformedGarmentShell(torsoSpec, 0.13 * S, L.torsoH * 0.91, {
            clearance: 0.026 * S, thickness: 0.024 * S, isArmorPlate: true
        }),
        matPrimary
    ));
    outerCuirass.position.y = L.torsoShiftY;
    animGroup.add(outerCuirass);

    // ---- 2. Sculpted Front Pectorals, Collar Gorget & Segmented Plackart ----
    let rightPecMesh = null;
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pecGeo = makeRoundedBox(L.pecW, L.pecH, L.pecD, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 1.12 });
        const pecMesh = markNamedPart(makeMesh(`pectoral_plate_${tag}`, pecGeo, matPrimary));
        pecMesh.position.set(sgn * L.pecX, L.pecY, L.pecZ);
        pecMesh.rotation.set(-0.08, sgn * 0.24, -sgn * 0.06);
        animGroup.add(pecMesh);
        if (idx === 1) rightPecMesh = pecMesh;

        const ventFrame = makeMesh(
            `chest_intake_${tag}`,
            makeRecessedPanel(0.064 * S, 0.044 * S, 0.022 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
            matTrim
        );
        ventFrame.position.set(sgn * (L.pecX + 0.014 * S), L.pecY - 0.052 * S, L.pecZ + 0.026 * S);
        ventFrame.rotation.set(0.06, sgn * 0.22, 0);
        animGroup.add(ventFrame);

        const clavStrap = makeMesh(
            `clavicle_clamp_${tag}`,
            makeRoundedBox(0.068 * S, 0.036 * S, 0.195 * S, 0.010 * S, 2, 2.3),
            matTrim
        );
        clavStrap.position.set(sgn * (L.collarHalfW + 0.018 * S), L.torsoH * 0.45, 0.004 * S);
        clavStrap.rotation.z = -sgn * 0.14;
        animGroup.add(clavStrap);

        for (const rOff of [-0.042 * S, 0.042 * S]) {
            const bolt = makeMesh(`chest_bolt_${tag}_${rOff > 0 ? 'a' : 'b'}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 6), matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sgn * (L.pecX + 0.035 * S), L.pecY + rOff, L.pecZ + 0.028 * S);
            animGroup.add(bolt);
        }
    }

    if (rightPecMesh) {
        mountSurfaceDecal('chest_unit_stencil_decal', rightPecMesh, matDecalStencil, [0.092 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.026 * S]
        });
    }

    // Armored Collar Gorget (front chin-guard + rear nape cowl for strong top-down & 3/4 read)
    const gorgetFront = markNamedPart(makeMesh(
        'collar_gorget_front',
        makeCurvedPatch(L.collarHalfW * 1.95, 0.068 * S, 0.022 * S, 0.42, 0.06, { segX: 12, segY: 4 }),
        matTrim
    ));
    gorgetFront.position.set(0, L.torsoH * 0.47, 0.118 * S);
    gorgetFront.rotation.x = -0.18;
    animGroup.add(gorgetFront);

    const gorgetRear = markNamedPart(makeMesh(
        'collar_gorget_rear',
        makeCurvedPatch(L.collarHalfW * 2.15, 0.088 * S, 0.024 * S, 0.44, 0.08, { segX: 12, segY: 4 }),
        matPrimary
    ));
    gorgetRear.position.set(0, L.torsoH * 0.49, -0.118 * S);
    gorgetRear.rotation.set(0.20, Math.PI, 0);
    animGroup.add(gorgetRear);

    // Segmented Abdominal Plackart & Tactical Belt
    for (let i = 0; i < 3; i++) {
        const wAb = (0.215 - i * 0.018) * S;
        const yAb = (-0.042 - i * 0.046) * S;
        const zAb = (0.162 - i * 0.009) * S;
        const abPlate = makeMesh(
            `ab_plackart_${i + 1}`,
            makeRoundedBox(wAb, 0.044 * S, 0.034 * S, 0.010 * S, 2, 2.3),
            i % 2 === 0 ? matPrimary : matTrim
        );
        abPlate.position.set(0, yAb, zAb);
        abPlate.rotation.x = 0.08;
        animGroup.add(abPlate);
    }

    const beltBuckle = markNamedPart(makeMesh(
        'waist_belt_buckle',
        makeRoundedBox(0.115 * S, 0.062 * S, 0.036 * S, 0.010 * S, 2, 2.4),
        matBrass
    ));
    beltBuckle.position.set(0, -0.188 * S, 0.156 * S);
    animGroup.add(beltBuckle);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankPlate = makeMesh(
            `flank_rib_plate_${tag}`,
            makeRoundedBox(0.038 * S, 0.165 * S, 0.155 * S, 0.010 * S, 2, 2.3),
            matTrim
        );
        flankPlate.position.set(sgn * (L.chestRx + 0.026 * S), -0.055 * S, 0.008 * S);
        animGroup.add(flankPlate);
    }

    // ---- 3. Recessed Reactor Bay, Spinning Core & Hinged Blast Hatch (lid_pivot) ----
    const reactorBay = markNamedPart(makeMesh(
        'reactor_housing_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayDepth, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }),
        matMetal
    ));
    reactorBay.position.set(0, L.bayY, L.bayZ);
    animGroup.add(reactorBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayY, L.bayZ + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('reactor_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false));

    const coreRing = makeMesh('reactor_core_ring', new THREE.TorusGeometry(L.rCore * 1.18, 0.007 * S, 8, 18), matBrass, false);
    corePivot.add(coreRing);

    const reactorGlass = makeMesh(
        'reactor_lens_glass',
        makeLatheProfile([
            [0, -0.004 * S], [L.rCore * 1.32, -0.004 * S], [L.rCore * 1.35, 0.008 * S], [L.rCore * 0.95, 0.016 * S], [0, 0.018 * S]
        ], 18),
        matGlass,
        false
    );
    reactorGlass.rotation.x = Math.PI * 0.5;
    reactorGlass.position.set(0, L.bayY, L.bayZ + 0.014 * S);
    animGroup.add(reactorGlass);

    const lidHingeY = L.bayY + L.bayH * 0.48;
    const lidHingeZ = L.bayZ + L.bayDepth * 0.50 + 0.006 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
        role: 'reactor_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const hingeBar = makeMesh('reactor_hatch_hinge', makeRoundedBox(L.bayW * 0.72, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4), matBrass);
    hingeBar.position.set(0, 0, 0.002 * S);
    lidOffset.add(hingeBar);

    const hatchPlate = markNamedPart(makeMesh(
        'reactor_hatch_door',
        makeRoundedBox(L.bayW * 0.92, L.bayH * 0.90, 0.022 * S, 0.007 * S, { segments: 2, smoothness: 2.3, taper: 0.92 }),
        matPrimary
    ));
    hatchPlate.position.set(0, -L.bayH * 0.46, 0.010 * S);
    lidOffset.add(hatchPlate);

    const hatchLatch = makeMesh('reactor_hatch_latch', makeRoundedBox(0.044 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
    hatchLatch.position.set(0, -L.bayH * 0.86, 0.020 * S);
    lidOffset.add(hatchLatch);

    mountSurfaceDecal('reactor_hatch_emblem_decal', hatchPlate, matDecalHatch, [L.bayW * 0.68, L.bayH * 0.68], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
    });

    // ---- 4. Articulated Shoulder Pauldrons (pauldron_l_pivot / pauldron_r_pivot) ----
    let pauldronROffset = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, animGroup, [sgn * L.shoulderHingeX, L.shoulderHingeY, 0], {
            role: 'shoulder_pauldron', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-10, 45] } : { z: [-45, 10] }
        }));
        const pOffset = makeOffsetGroup(pPivot, `pauldron_${tag}_offset`, { rot: [0, 0, sgn * openAmount * 0.26] });
        if (sgn < 0) pauldronROffset = pOffset;

        const knuckle = makeMesh(`pauldron_knuckle_${tag}`, makeRoundedBox(0.056 * S, 0.048 * S, 0.072 * S, 0.012 * S, 2, 2.4), matMetal);
        knuckle.position.set(0, 0, 0);
        pOffset.add(knuckle);

        const capMain = markNamedPart(makeMesh(
            `pauldron_carapace_${tag}`,
            makeRoundedBox(L.pauldronW, L.pauldronH, L.pauldronD, 0.022 * S, { segments: 2, smoothness: 2.35, taper: 0.84 }),
            matPrimary
        ));
        capMain.position.set(sgn * (L.pauldronW * 0.48), 0.018 * S, 0);
        capMain.rotation.z = -sgn * 0.28;
        pOffset.add(capMain);

        const capRidge = makeMesh(
            `pauldron_ridge_${tag}`,
            makeRoundedBox(L.pauldronW * 0.72, 0.032 * S, L.pauldronD * 0.88, 0.009 * S, 2, 2.4),
            matTrim
        );
        capRidge.position.set(sgn * (L.pauldronW * 0.44), L.pauldronH * 0.50, 0);
        capRidge.rotation.z = -sgn * 0.24;
        pOffset.add(capRidge);

        const capSkirt = makeMesh(
            `pauldron_skirt_${tag}`,
            makeCurvedPatch(L.pauldronD * 0.92, 0.072 * S, 0.018 * S, 0.22, 0.10, { segX: 8, segY: 4 }),
            matFrame
        );
        capSkirt.position.set(sgn * (L.pauldronW * 0.88), -0.048 * S, 0);
        capSkirt.rotation.set(0, sgn * Math.PI * 0.5, 0);
        pOffset.add(capSkirt);

        const pGlow = makeMesh(`pauldron_strip_${tag}`, makeRoundedBox(0.016 * S, 0.018 * S, L.pauldronD * 0.52, 0.005 * S, 2, 2.2), matCore, false);
        pGlow.position.set(sgn * (L.pauldronW * 0.92), 0.026 * S, 0);
        pOffset.add(pGlow);

        if (pauldronsTier >= 3) {
            const heavyShield = makeMesh(
                `pauldron_heavy_vane_${tag}`,
                makeRoundedBox(0.034 * S, L.pauldronH * 0.82, L.pauldronD * 0.72, 0.010 * S, 2, 2.3),
                matBrass
            );
            heavyShield.position.set(sgn * (L.pauldronW * 0.96), 0.068 * S, -0.012 * S);
            heavyShield.rotation.z = sgn * 0.18;
            pOffset.add(heavyShield);
        }

        addCollider({
            name: `col_pauldron_${tag}`, type: 'box', parentNode: pPivot,
            center: [sgn * L.pauldronW * 0.48, 0.01 * S, 0],
            halfExtents: [L.pauldronW * 0.54, L.pauldronH * 0.58, L.pauldronD * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 5. Asymmetric Hero Shoulder Rig (Sensor Pod + Comm Antenna + Right Cell Pack) ----
    if (hasShoulderRig) {
        const sensorBase = markNamedPart(makeMesh(
            'shoulder_sensor_housing',
            makeRoundedBox(0.074 * S, 0.068 * S, 0.095 * S, 0.014 * S, 2, 2.4),
            matFrame
        ));
        sensorBase.position.set(L.collarHalfW + 0.042 * S, L.torsoH * 0.54, -0.024 * S);
        animGroup.add(sensorBase);

        const sensorLens = makeMesh('shoulder_sensor_lens', new THREE.CylinderGeometry(L.rSensor, L.rSensor * 1.08, 0.024 * S, 12), matCore, false);
        sensorLens.rotation.x = Math.PI * 0.5;
        sensorLens.position.set(L.collarHalfW + 0.042 * S, L.torsoH * 0.54, 0.026 * S);
        animGroup.add(sensorLens);

        const commWhip = makeMesh(
            'shoulder_comm_antenna',
            makeTaperedTube([
                [L.collarHalfW + 0.062 * S, L.torsoH * 0.56, -0.056 * S],
                [L.collarHalfW + 0.078 * S, L.torsoH * 0.84, -0.085 * S],
                [L.collarHalfW + 0.088 * S, L.torsoH * 1.05, -0.105 * S]
            ], [0.0085 * S, 0.005 * S, 0.0028 * S], 10, 6),
            matMetal
        );
        animGroup.add(commWhip);

        const cellRack = makeMesh('chest_cell_rack_r', makeRoundedBox(0.064 * S, 0.072 * S, 0.042 * S, 0.010 * S, 2, 2.3), matBrass);
        cellRack.position.set(-L.chestRx - 0.018 * S, -0.115 * S, 0.115 * S);
        cellRack.rotation.y = -0.42;
        animGroup.add(cellRack);

        const powerConduit = makeMesh(
            'chest_power_conduit_r',
            makeTaperedTube([
                [-L.chestRx - 0.012 * S, -0.085 * S, 0.112 * S],
                [-L.chestRx - 0.036 * S, 0.025 * S, 0.082 * S],
                [-L.collarHalfW - 0.022 * S, 0.145 * S, 0.032 * S]
            ], [0.011 * S, 0.010 * S, 0.011 * S], 12, 8),
            matFrame
        );
        animGroup.add(powerConduit);
    }

    // ---- 6. Back-3/4 & Top-Down Dorsal Spine + Twin Vernier Thrusters ----
    const backCarapace = markNamedPart(makeMesh(
        'dorsal_backplate',
        makeRoundedBox(0.265 * S, 0.295 * S, 0.064 * S, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 1.10 }),
        matPrimary
    ));
    backCarapace.position.set(0, 0.035 * S, L.backPlateZ);
    animGroup.add(backCarapace);

    for (let i = 0; i < 3; i++) {
        const spineNode = makeMesh(
            `dorsal_vertebra_${i + 1}`,
            makeRoundedBox((0.082 - i * 0.008) * S, 0.056 * S, 0.042 * S, 0.010 * S, 2, 2.4),
            i === 1 ? matBrass : matTrim
        );
        spineNode.position.set(0, (0.095 - i * 0.078) * S, L.backPlateZ - 0.036 * S);
        animGroup.add(spineNode);
    }

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grabBar = makeMesh(
            `dorsal_grab_handle_${tag}`,
            makeTaperedTube([
                [sgn * 0.068 * S, 0.175 * S, L.backPlateZ + 0.008 * S],
                [sgn * 0.068 * S, 0.215 * S, L.backPlateZ - 0.024 * S],
                [sgn * 0.118 * S, 0.215 * S, L.backPlateZ - 0.024 * S],
                [sgn * 0.118 * S, 0.175 * S, L.backPlateZ + 0.008 * S]
            ], 0.009 * S, 12, 6),
            matMetal
        );
        animGroup.add(grabBar);
    }

    if (hasBackThrusters) {
        const nozzleGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 0.68, 0], [L.rNozzle * 0.78, -0.028 * S],
            [L.rNozzle, -0.082 * S], [L.rNozzle * 0.82, -0.082 * S], [0, -0.022 * S]
        ], 14);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * 0.115 * S;
            const podY = 0.055 * S;
            const podZ = L.backPlateZ - 0.068 * S;

            const podHousing = markNamedPart(makeMesh(
                `thruster_pod_${tag}`,
                makeRoundedBox(0.105 * S, 0.195 * S, 0.092 * S, 0.018 * S, 2, 2.35),
                matTrim
            ));
            podHousing.position.set(podX, podY, podZ);
            podHousing.rotation.x = 0.16;
            animGroup.add(podHousing);

            const podIntake = makeMesh(
                `thruster_intake_${tag}`,
                makeRecessedPanel(0.068 * S, 0.026 * S, 0.056 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
                matFrame
            );
            podIntake.position.set(podX, podY + 0.102 * S, podZ + 0.012 * S);
            animGroup.add(podIntake);

            makeStrutBetween(`thruster_strut_${tag}`, [sgn * 0.075 * S, podY, L.backPlateZ], [podX, podY, podZ + 0.015 * S], 0.018 * S, matMetal, { embed: 0.016 * S, parent: animGroup });

            const nozzle = makeMesh(`thruster_nozzle_${tag}`, nozzleGeo, matMetal);
            nozzle.position.set(podX, podY - 0.082 * S, podZ - 0.016 * S);
            nozzle.rotation.x = 0.24;
            animGroup.add(nozzle);

            const burnCore = makeMesh(`thruster_glow_${tag}`, new THREE.CylinderGeometry(L.rNozzle * 0.56, L.rNozzle * 0.42, 0.022 * S, 10), matCore, false);
            burnCore.position.set(podX, podY - 0.125 * S, podZ - 0.028 * S);
            burnCore.rotation.x = 0.24;
            animGroup.add(burnCore);

            addSocket(`thruster_fx_${idx + 1}`, animGroup, [podX, podY - 0.165 * S, podZ - 0.042 * S], [Math.PI * 0.5 + 0.24, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }

        addCollider({
            name: 'col_back_thrusters', type: 'box', parentNode: animGroup,
            center: [0, 0.03 * S, L.backPlateZ - 0.065 * S],
            halfExtents: [0.175 * S, 0.135 * S, 0.068 * S],
            layer: 'equipment'
        });
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('back_mount', animGroup, [0, 0.04 * S, -L.backMountZ], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear']
    });
    if (pauldronROffset) {
        addSocket('shoulder_mount_r', pauldronROffset, [-L.pauldronW * 0.25, L.pauldronH * 0.58, 0], [0, 0, 0], {
            accepts: ['weapon_ranged', 'prop_small']
        });
    }

    addCollider({
        name: 'col_cuirass_main', type: 'box', parentNode: animGroup,
        center: [0, 0.01 * S, 0.005 * S],
        halfExtents: [L.chestRx + 0.048 * S, L.torsoH * 0.54, L.chestRz + 0.065 * S],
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