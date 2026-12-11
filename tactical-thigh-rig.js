// Asset: tactical_thigh_rig | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Blueprint: Curved MOLLE drop-leg platform + hinged utility pouch + Kydex retention holster + Cobra leg straps

export const meta = {
    id: 'tactical_thigh_rig',
    name: 'Tactical Thigh Rig',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_thigh', 'openable_pouch', 'holster_retention'],
    sceneTags: ['tactical', 'thigh_rig', 'holster', 'pouch', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'urban_slate'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasTacticalLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Patrol Rig', values: { colorway: 'ranger_olive', fitClearance: 1.0, strapMode: 'worn', hasTacticalLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked Slate', values: { colorway: 'urban_slate', fitClearance: 0.9, strapMode: 'tucked', hasTacticalLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coyote Loadout', values: { colorway: 'coyote_tan', fitClearance: 1.2, strapMode: 'worn', hasTacticalLight: true, openAmount: 0.2, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Deployed', values: { colorway: 'urban_slate', fitClearance: 1.05, strapMode: 'worn', hasTacticalLight: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Quick-Draw', values: { colorway: 'coyote_tan', fitClearance: 1.1, strapMode: 'tucked', hasTacticalLight: true, openAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'recon_chest_rig', 'tactical_nvg_goggles', 'field_medic_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'urban_slate'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasTacticalLight = options.hasTacticalLight !== undefined ? Boolean(options.hasTacticalLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, hasTacticalLight, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#3D4F3B', kydex: '#2D342E', strap: '#2A2F2B', metal: '#B8C4D0', brass: '#D4A24C', insert: '#C93B4B', glow: '#00E5FF', patchBg: '#2A3829' },
        coyote_tan: { cordura: '#A98A63', kydex: '#5C4A38', strap: '#4A3C2E', metal: '#525964', brass: '#D4A24C', insert: '#FF9E2C', glow: '#FF9E2C', patchBg: '#5C4A38' },
        urban_slate: { cordura: '#46505C', kydex: '#262C34', strap: '#1E232A', metal: '#B8C4D0', brass: '#8E9AA8', insert: '#2F6FD6', glow: '#00E5FF', patchBg: '#262C34' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        rThigh: Math.max(0.088, (clr.torsoHalfW || 0.21) * 0.45 * fitClearance) * S,
        platW: 0.25 * S,
        platH: 0.23 * S,
        platT: 0.018 * S,
        platZ: 0.014 * S,
        platCurvX: 1.55 / S,
        hangerTopY: 0.225 * S,
        pouchX: -0.056 * S,
        pouchW: 0.104 * S,
        pouchH: 0.148 * S,
        pouchD: 0.064 * S,
        pouchCenterY: -0.008 * S,
        pouchTopY: 0.066 * S,
        pouchRearZ: 0.020 * S,
        pouchMidZ: 0.044 * S,
        holsterX: 0.062 * S,
        holsterW: 0.092 * S,
        holsterH: 0.172 * S,
        holsterD: 0.060 * S,
        holsterCenterY: -0.006 * S,
        holsterTopY: 0.080 * S,
        holsterMidZ: 0.042 * S,
        rSnap: 0.008 * S,
        rBolt: 0.0065 * S,
        rLight: 0.017 * S,
        rCarabiner: 0.022 * S
    });

    const matCordura = makeMat('mat_cordura_primary', 'primary_surface', {
        color: pal.cordura, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matKydex = makeMat('mat_kydex_shell', 'secondary_trim', {
        color: pal.kydex, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matStrap = makeMat('mat_webbing_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matInsert = makeMat('mat_pouch_insert', 'cloth_accent', {
        color: pal.insert, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 24, w - 32, h - 48);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.72, 108);
        ctx.lineTo(w * 0.5, 92);
        ctx.lineTo(w * 0.28, 108);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-05', w * 0.5, 162, w - 56);
        ctx.fillStyle = pal.glow;
        ctx.fillRect(w * 0.34, 198, w * 0.32, 12);
    }, {
        size: 256, roughness: 0.76, metalness: 0.04, transparent: true, alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_cordura_primary) matByName.mat_cordura_primary.color.set(p.cordura);
        if (matByName.mat_kydex_shell) matByName.mat_kydex_shell.color.set(p.kydex);
        if (matByName.mat_webbing_strap) matByName.mat_webbing_strap.color.set(p.strap);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_pouch_insert) matByName.mat_pouch_insert.color.set(p.insert);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.glow);
            setDayEmissive(matByName.mat_beacon_core, p.glow, 0.28);
            setNightEmissive(matByName.mat_beacon_core, p.glow, 1.45);
        }
    });

    const rigSwayPivot = markNamedPart(mountPivotAtLocal('rig_sway_pivot', animGroup, [0, 0, 0], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 12], z: [-6, 6] }
    }));

    // Primary Curved MOLLE Platform + Ergonomic Quilted Backing Pad
    const platformMesh = markNamedPart(makeMesh(
        'thigh_platform',
        makeCurvedPatch(L.platW, L.platH, L.platT, L.platCurvX, 0.14, { segX: 12, segY: 8, oval: 0.12 }),
        matCordura
    ));
    platformMesh.position.set(0, 0, L.platZ);
    rigSwayPivot.add(platformMesh);

    const padMesh = markNamedPart(makeMesh(
        'platform_pad',
        makeCurvedPatch(L.platW * 0.88, L.platH * 0.86, 0.014 * S, L.platCurvX, 0.10, { segX: 10, segY: 6, oval: 0.14 }),
        matStrap
    ));
    padMesh.position.set(0, 0, L.platZ - 0.012 * S);
    rigSwayPivot.add(padMesh);

    for (const [idx, rx] of [-0.058 * S, 0, 0.058 * S].entries()) {
        const rib = makeMesh(`pad_vent_rib_${idx + 1}`, makeRoundedBox(0.022 * S, L.platH * 0.72, 0.012 * S, 0.004 * S, 2, 2.3), matKydex);
        const zCurve = -0.5 * L.platCurvX * rx * rx;
        rib.position.set(rx, 0, L.platZ - 0.018 * S + zCurve);
        rigSwayPivot.add(rib);
    }

    for (const [idx, wy] of [-0.068 * S, 0, 0.068 * S].entries()) {
        const web = makeMesh(
            `molle_web_${idx + 1}`,
            makeCurvedPatch(L.platW * 0.88, 0.022 * S, 0.009 * S, L.platCurvX, 0.0, { segX: 10, segY: 2 }),
            matStrap
        );
        web.position.set(0, wy, L.platZ + 0.010 * S);
        rigSwayPivot.add(web);
    }

    // Drop-Leg Vertical Hanger & Swivel Belt Yoke
    const hangerStrap = markNamedPart(makeMesh('hanger_strap_main', makeRoundedBox(0.046 * S, 0.145 * S, 0.012 * S, 0.004 * S, 2, 2.3), matStrap));
    hangerStrap.position.set(0, 0.152 * S, L.platZ - 0.004 * S);
    const hangerBuckle = markNamedPart(makeMesh('hanger_yoke_buckle', makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal));
    hangerBuckle.position.set(0, 0.142 * S, L.platZ + 0.002 * S);
    const hangerKeeper = makeMesh('hanger_keeper_bar', makeRoundedBox(0.054 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.2), matBrass);
    hangerKeeper.position.set(0, 0.178 * S, L.platZ - 0.001 * S);
    const beltLoop = markNamedPart(makeMesh('belt_loop_cuff', makeRoundedBox(0.056 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.3), matCordura));
    beltLoop.position.set(0, L.hangerTopY, L.platZ - 0.008 * S);
    rigSwayPivot.add(hangerStrap, hangerBuckle, hangerKeeper, beltLoop);

    // Twin Thigh Retention Straps & Chunky Cobra Quick-Release Buckles
    for (const [sIdx, sy] of [0.062 * S, -0.062 * S].entries()) {
        const tag = sIdx === 0 ? 'top' : 'bot';
        const anchorX = L.platW * 0.43;
        const anchorZ = L.platZ - 0.008 * S - 0.5 * L.platCurvX * anchorX * anchorX;
        const pts = [];
        if (strapMode === 'worn') {
            const segs = 12;
            for (let i = 0; i <= segs; i++) {
                const t = i / segs;
                const ang = -0.36 * Math.PI + t * (1.72 * Math.PI);
                const px = Math.sin(ang) * L.rThigh * 1.12;
                const pz = -L.rThigh * 0.94 + Math.cos(ang) * L.rThigh * 0.96;
                pts.push([px, sy, pz]);
            }
            pts[0] = [-anchorX, sy, anchorZ];
            pts[pts.length - 1] = [anchorX, sy, anchorZ];
        } else {
            pts.push(
                [-anchorX, sy, anchorZ],
                [-anchorX * 0.55, sy, L.platZ - 0.030 * S],
                [0, sy, L.platZ - 0.032 * S],
                [anchorX * 0.55, sy, L.platZ - 0.030 * S],
                [anchorX, sy, anchorZ]
            );
        }
        const strapGeo = makeTaperedTube(pts, 0.017 * S, 16, 8, { profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0] });
        rigSwayPivot.add(markNamedPart(makeMesh(`thigh_strap_${tag}`, strapGeo, matStrap)));

        const bX = strapMode === 'worn' ? -L.rThigh * 0.98 : -anchorX * 0.45;
        const bZ = strapMode === 'worn' ? -L.rThigh * 0.62 : L.platZ - 0.028 * S;
        const buckle = makeMesh(`cobra_buckle_${tag}`, makeRoundedBox(0.032 * S, 0.040 * S, 0.020 * S, 0.005 * S, 2, 2.3), matKydex);
        buckle.position.set(bX, sy, bZ);
        if (strapMode === 'worn') buckle.rotation.y = -Math.PI * 0.36;
        rigSwayPivot.add(buckle);

        for (const [eIdx, ey] of [-0.018 * S, 0.018 * S].entries()) {
            const ear = makeMesh(`cobra_ear_${tag}_${eIdx + 1}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.2), matBrass);
            ear.position.set(bX, sy + ey, bZ);
            if (strapMode === 'worn') ear.rotation.y = -Math.PI * 0.36;
            rigSwayPivot.add(ear);
        }
    }

    // Left Asymmetric Assembly: Recessed Utility / Admin Pouch + Articulated Flap Lid
    const pouchBody = markNamedPart(makeMesh(
        'pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.010 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
        matCordura
    ));
    pouchBody.position.set(L.pouchX, L.pouchCenterY, L.pouchMidZ);
    rigSwayPivot.add(pouchBody);

    const pouchTrim = makeMesh('pouch_front_trim', makeRoundedBox(L.pouchW * 0.88, 0.020 * S, 0.010 * S, 0.004 * S, 2, 2.3), matStrap);
    pouchTrim.position.set(L.pouchX, L.pouchCenterY - 0.044 * S, L.pouchMidZ + L.pouchD * 0.5 + 0.002 * S);
    rigSwayPivot.add(pouchTrim);

    const pouchInsert = markNamedPart(makeMesh('pouch_insert_pack', makeRoundedBox(L.pouchW * 0.72, L.pouchH * 0.42, L.pouchD * 0.56, 0.008 * S, 2, 2.3), matInsert));
    pouchInsert.position.set(L.pouchX, L.pouchTopY - 0.018 * S, L.pouchMidZ);
    const pouchAntenna = makeMesh('pouch_insert_pull', makeTaperedTube([[0, 0, 0], [0.006 * S, 0.026 * S, 0.004 * S]], [0.005 * S, 0.003 * S], 6, 6), matMetal);
    pouchAntenna.position.set(L.pouchX + 0.022 * S, L.pouchTopY - 0.002 * S, L.pouchMidZ - 0.006 * S);
    rigSwayPivot.add(pouchInsert, pouchAntenna);

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', rigSwayPivot, [L.pouchX, L.pouchTopY, L.pouchRearZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const flapTop = markNamedPart(makeMesh('pouch_flap_top', makeRoundedBox(L.pouchW * 1.04, 0.016 * S, L.pouchD + 0.014 * S, 0.006 * S, 2, 2.4), matCordura));
    flapTop.position.set(0, 0.007 * S, (L.pouchD + 0.008 * S) * 0.5);
    const flapFront = markNamedPart(makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 1.02, 0.072 * S, 0.015 * S, 0.005 * S, 2, 2.35), matCordura));
    flapFront.position.set(0, -0.028 * S, L.pouchD + 0.008 * S);
    const flapTab = makeMesh('pouch_flap_tab', makeRoundedBox(0.032 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.2), matStrap);
    flapTab.position.set(0, -0.068 * S, L.pouchD + 0.010 * S);
    const flapSnap = makeMesh('pouch_flap_snap', new THREE.CylinderGeometry(L.rSnap, L.rSnap, 0.008 * S, 8), matBrass);
    flapSnap.rotation.x = Math.PI * 0.5;
    flapSnap.position.set(0, -0.056 * S, L.pouchD + 0.016 * S);
    flapLidOffset.add(flapTop, flapFront, flapTab, flapSnap);

    mountSurfaceDecal('pouch_patch_decal', flapFront, matPatchDecal, [L.pouchW * 0.78, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.008 * S]
    });

    // Right Asymmetric Assembly: Molded Kydex Hard-Shell Holster + Rotating SLS Retention Hood
    const holsterShell = markNamedPart(makeMesh(
        'holster_shell',
        makeRoundedBox(L.holsterW, L.holsterH, L.holsterD, 0.013 * S, 2, 2.35, 1.15),
        matKydex
    ));
    holsterShell.position.set(L.holsterX, L.holsterCenterY, L.holsterMidZ);
    rigSwayPivot.add(holsterShell);

    const holsterMouth = markNamedPart(makeMesh(
        'holster_mouth_cavity',
        makeRecessedPanel(L.holsterW * 0.88, 0.026 * S, L.holsterD * 0.82, 0.008 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
        matStrap
    ));
    holsterMouth.position.set(L.holsterX, L.holsterTopY - 0.006 * S, L.holsterMidZ);
    rigSwayPivot.add(holsterMouth);

    for (const [rIdx, rx] of [-0.026 * S, 0.026 * S].entries()) {
        const rib = makeMesh(`holster_rib_${rIdx + 1}`, makeRoundedBox(0.014 * S, L.holsterH * 0.72, 0.012 * S, 0.004 * S, 2, 2.3), matKydex);
        rib.position.set(L.holsterX + rx, L.holsterCenterY - 0.004 * S, L.holsterMidZ + L.holsterD * 0.5 + 0.002 * S);
        rigSwayPivot.add(rib);
    }
    for (const [bIdx, by] of [0.024 * S, -0.042 * S].entries()) {
        const bolt = makeMesh(`holster_bolt_${bIdx + 1}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6), matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(L.holsterX, L.holsterCenterY + by, L.holsterMidZ + L.holsterD * 0.5 + 0.006 * S);
        rigSwayPivot.add(bolt);
    }

    const holsterHoodPivot = markNamedPart(mountPivotAtLocal('holster_hood_pivot', rigSwayPivot, [L.holsterX, L.holsterTopY - 0.014 * S, L.holsterMidZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const holsterHoodOffset = makeOffsetGroup(holsterHoodPivot, 'holster_hood_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hoodArchPts = [
        [-L.holsterW * 0.44, 0, 0],
        [-L.holsterW * 0.36, 0.036 * S, 0],
        [0, 0.048 * S, 0],
        [L.holsterW * 0.36, 0.036 * S, 0],
        [L.holsterW * 0.44, 0, 0]
    ];
    const hoodArch = markNamedPart(makeMesh('holster_hood_arch', makeTaperedTube(hoodArchPts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }), matKydex));
    const hoodPaddle = makeMesh('holster_thumb_paddle', makeRoundedBox(0.014 * S, 0.028 * S, 0.026 * S, 0.004 * S, 2, 2.2), matBrass);
    hoodPaddle.position.set(-L.holsterW * 0.46, 0.010 * S, -0.008 * S);
    holsterHoodOffset.add(hoodArch, hoodPaddle);

    // Upper-Left Tactical Carabiner & Paracord Utility Loop
    const carabinerPts = [
        [0, 0, 0],
        [-L.rCarabiner * 0.85, -L.rCarabiner * 0.35, 0],
        [-L.rCarabiner * 0.72, -L.rCarabiner * 1.45, 0],
        [0, -L.rCarabiner * 1.75, 0],
        [L.rCarabiner * 0.65, -L.rCarabiner * 1.35, 0],
        [L.rCarabiner * 0.60, -L.rCarabiner * 0.35, 0],
        [0, 0, 0]
    ];
    const carabinerMesh = markNamedPart(makeMesh('tactical_carabiner', makeTaperedTube(carabinerPts, 0.005 * S, 14, 6), matMetal));
    carabinerMesh.position.set(-L.platW * 0.44, 0.088 * S, L.platZ + 0.006 * S);
    const carabinerGate = makeMesh('carabiner_gate', new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.022 * S, 6), matBrass);
    carabinerGate.position.set(-L.platW * 0.44 + L.rCarabiner * 0.62, 0.088 * S - L.rCarabiner * 0.85, L.platZ + 0.006 * S);
    const paracordLoop = makeMesh('paracord_pull_loop', makeTaperedTube([[0, 0, 0], [-0.006 * S, -0.032 * S, 0.006 * S], [0.006 * S, -0.044 * S, 0.004 * S]], [0.0045 * S, 0.004 * S, 0.0045 * S], 8, 6), matInsert);
    paracordLoop.position.set(-L.platW * 0.44, 0.088 * S - L.rCarabiner * 1.65, L.platZ + 0.006 * S);
    rigSwayPivot.add(carabinerMesh, carabinerGate, paracordLoop);

    // Optional Side-Mounted Tactical Strobe Beacon / LED Torch Pod (structure knob)
    if (hasTacticalLight) {
        const lightX = L.holsterX + L.holsterW * 0.5 + L.rLight * 0.82;
        const lightY = L.holsterCenterY + 0.012 * S;
        const lightZ = L.holsterMidZ - 0.006 * S;

        const lightMount = makeMesh('light_pod_mount', makeRoundedBox(0.026 * S, 0.056 * S, 0.026 * S, 0.005 * S, 2, 2.3), matKydex);
        lightMount.position.set(lightX - 0.014 * S, lightY, lightZ);

        const bodyProfile = [
            [0, -0.046 * S],
            [L.rLight * 0.82, -0.046 * S],
            [L.rLight * 0.88, -0.038 * S],
            [L.rLight * 0.88, 0.032 * S],
            [L.rLight * 1.06, 0.038 * S],
            [L.rLight * 1.06, 0.048 * S],
            [0, 0.048 * S]
        ];
        const lightBody = markNamedPart(makeMesh('light_pod_body', makeLatheProfile(bodyProfile, 12), matMetal));
        lightBody.position.set(lightX, lightY, lightZ);

        const lightCore = markNamedPart(makeMesh('light_pod_core', new THREE.CylinderGeometry(L.rLight * 0.72, L.rLight * 0.72, 0.008 * S, 10), matGlow, false));
        lightCore.position.set(lightX, lightY + 0.047 * S, lightZ);

        const lightLens = makeMesh('light_pod_lens', new THREE.SphereGeometry(L.rLight * 0.86, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        lightLens.position.set(lightX, lightY + 0.048 * S, lightZ);

        rigSwayPivot.add(lightMount, lightBody, lightCore, lightLens);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('hip_holster_r', rigSwayPivot, [L.holsterX, L.holsterTopY + 0.012 * S, L.holsterMidZ], [0, 0, 0], { accepts: ['weapon_ranged', 'weapon_melee', 'tool'] });
    addSocket('interior_socket', rigSwayPivot, [L.pouchX, L.pouchCenterY, L.pouchMidZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([platformMesh, pouchBody, holsterShell], { name: 'col_thigh_rig_main', type: 'box', parentNode: rigSwayPivot, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider([hangerStrap, beltLoop], { name: 'col_thigh_rig_hanger', type: 'box', parentNode: rigSwayPivot, pad: 0.006 * S, layer: 'equipment' });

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