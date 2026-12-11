// Asset: tactical_elbow_guard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated ballistic elbow guard with hinged upper/lower armor wings, EVA liner, wrap straps, and side sensor pod.
// Pivot: attach-point (elbow joint center [0,0,0], +Z outer impact face, +Y upper arm).

export const meta = {
    id: 'tactical_elbow_guard',
    name: 'Tactical Elbow Guard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.22,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_limb', 'articulated_armor', 'impact_protection'],
    sceneTags: ['tactical', 'elbow_guard', 'armor', 'wearable', 'scifi_trooper', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_olive',
            options: ['ranger_olive', 'stealth_obsidian', 'desert_coyote', 'urban_cobalt']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.88,
            max: 1.18,
            step: 0.06
        },
        strapMode: {
            type: 'select',
            group: 'structure',
            default: 'dual_buckle',
            options: ['dual_buckle', 'tucked']
        },
        hasSidePod: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ranger Tactical',
            values: {
                colorway: 'ranger_olive',
                fitClearance: 1.0,
                strapMode: 'dual_buckle',
                hasSidePod: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Stealth Low-Profile',
            values: {
                colorway: 'stealth_obsidian',
                fitClearance: 0.90,
                strapMode: 'tucked',
                hasSidePod: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Desert Flex',
            values: {
                colorway: 'desert_coyote',
                fitClearance: 1.15,
                strapMode: 'dual_buckle',
                hasSidePod: true,
                openAmount: 0.4,
                nightMode: false,
                scale: 1.20
            }
        },
        night_or_state: {
            label: 'Night Ops Beacon',
            values: {
                colorway: 'urban_cobalt',
                fitClearance: 1.0,
                strapMode: 'dual_buckle',
                hasSidePod: true,
                openAmount: 0.6,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Direct-Mount Recon',
            values: {
                colorway: 'stealth_obsidian',
                fitClearance: 1.05,
                strapMode: 'tucked',
                hasSidePod: true,
                openAmount: 0.2,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'tactical_knee_pad',
        'tactical_combat_helmet',
        'tactical_chest_rig',
        'tactical_utility_bracer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_obsidian', 'desert_coyote', 'urban_cobalt'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.88, 1.18, 1.0);
    const strapMode = pick(options.strapMode, ['dual_buckle', 'tucked'], 'dual_buckle');
    const hasSidePod = options.hasSidePod !== undefined ? Boolean(options.hasSidePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, hasSidePod, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            shell: '#3F5A45',
            cap: '#2E3A32',
            liner: '#32363B',
            rubber: '#262A2F',
            metal: '#8A949E',
            led: '#00E5FF',
            stencil: '#D8E3C8'
        },
        stealth_obsidian: {
            shell: '#343A42',
            cap: '#232830',
            liner: '#1E2228',
            rubber: '#1A1D22',
            metal: '#7D8792',
            led: '#FF3B6B',
            stencil: '#C8D2DC'
        },
        desert_coyote: {
            shell: '#9C8262',
            cap: '#6E5A42',
            liner: '#473D32',
            rubber: '#342D26',
            metal: '#B59B6D',
            led: '#FF9E2C',
            stencil: '#FFF2D6'
        },
        urban_cobalt: {
            shell: '#2F5A96',
            cap: '#233A5C',
            liner: '#2C323B',
            rubber: '#20242B',
            metal: '#B8C4D0',
            led: '#00E5FF',
            stencil: '#E8F2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance
    });
    const clearanceScale = clamp((clr.strapClearance || 0.015) / 0.015, 0.92, 1.15, 1.0);

    const rCavity = 0.056 * S * fitClearance * clearanceScale;
    const L = strictLayout({
        S,
        rCavity,
        linerW: 0.132 * S * fitClearance,
        linerH: 0.128 * S,
        linerThick: 0.014 * S,
        linerZ: rCavity + 0.008 * S,
        shellW: 0.124 * S * fitClearance,
        shellH: 0.118 * S,
        shellThick: 0.016 * S,
        shellZ: rCavity + 0.022 * S,
        capW: 0.092 * S,
        capH: 0.096 * S,
        capDepth: 0.026 * S,
        capZ: rCavity + 0.036 * S,
        recessW: 0.062 * S,
        recessH: 0.034 * S,
        recessD: 0.014 * S,
        recessDepth: 0.006 * S,
        hingeY: 0.062 * S,
        hingeZ: rCavity + 0.018 * S,
        hingeX: 0.044 * S,
        wingW: 0.116 * S * fitClearance,
        wingH: 0.072 * S,
        wingThick: 0.014 * S,
        rRivet: 0.0065 * S,
        rPin: 0.008 * S,
        strapYOffset: 0.036 * S,
        strapThick: 0.006 * S,
        strapWidth: 0.026 * S,
        podX: -0.068 * S * fitClearance,
        podZ: rCavity + 0.004 * S
    });

    const matShell = makeMat('mat_armor_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.48,
        metalness: 0.08,
        microKind: 'carbon_weave',
        weathering: 'subtle'
    });
    const matCap = makeMat('mat_impact_cap', 'secondary_trim', {
        color: pal.cap,
        roughness: 0.36,
        metalness: 0.18,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matLiner = makeMat('mat_liner_foam', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.20,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.led,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.led,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.led,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.led,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_tactical_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 28, 0.72)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.led;
        ctx.fillRect(34, 38, 16, h - 76);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EG-04', 72, h * 0.44, w - 180);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MIL-SPEC // A2', 74, h * 0.74, w - 180);
        ctx.beginPath();
        ctx.moveTo(w - 92, h * 0.30);
        ctx.lineTo(w - 56, h * 0.50);
        ctx.lineTo(w - 92, h * 0.70);
        ctx.lineWidth = 10;
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_armor_shell) matByName.mat_armor_shell.color.set(p.shell);
        if (matByName.mat_impact_cap) matByName.mat_impact_cap.color.set(p.cap);
        if (matByName.mat_liner_foam) matByName.mat_liner_foam.color.set(p.liner);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.led);
            setDayEmissive(matByName.mat_beacon_led, p.led, 0.25);
            setNightEmissive(matByName.mat_beacon_led, p.led, 1.45);
        }
    });

    // 1. Primary Central Liner & Ballistic Shell
    const linerPad = markNamedPart(makeMesh(
        'elbow_liner_pad',
        makeCurvedPatch(L.linerW, L.linerH, L.linerThick, 0.042 * S, 0.014 * S, { segX: 14, segY: 8, oval: 0.18 }),
        matLiner
    ));
    linerPad.position.set(0, 0, L.linerZ);
    animGroup.add(linerPad);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bolster = makeMesh(
            `elbow_liner_bolster_${side}`,
            makeRoundedBox(0.022 * S, L.linerH * 0.78, 0.028 * S, 0.008 * S, 2, 2.4),
            matLiner
        );
        bolster.position.set(sgn * (L.linerW * 0.45), 0, L.linerZ - 0.022 * S);
        bolster.rotation.y = sgn * -0.45;
        animGroup.add(bolster);
    }

    const shellChassis = markNamedPart(makeMesh(
        'elbow_shell_chassis',
        makeCurvedPatch(L.shellW, L.shellH, L.shellThick, 0.036 * S, 0.012 * S, { segX: 14, segY: 8, oval: 0.22 }),
        matShell
    ));
    shellChassis.position.set(0, 0, L.shellZ);
    animGroup.add(shellChassis);

    // 2. Hero Octagonal Hard-Shell Impact Cap + Corner Bumpers + Rivets + Recessed Decal Bay
    const cw = L.capW * 0.5;
    const ch = L.capH * 0.5;
    const cut = 0.018 * S;
    const capOutline = [
        [-cw + cut, -ch], [cw - cut, -ch],
        [cw, -ch + cut], [cw, ch - cut],
        [cw - cut, ch], [-cw + cut, ch],
        [-cw, ch - cut], [-cw, -ch + cut]
    ];
    const impactCap = markNamedPart(makeMesh(
        'elbow_impact_cap',
        makeBeveledExtrude(capOutline, L.capDepth, 0.006 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S }),
        matCap
    ));
    impactCap.position.set(0, 0, L.capZ - L.capDepth * 0.5);
    animGroup.add(impactCap);

    const recessPanel = markNamedPart(makeMesh(
        'elbow_center_recess',
        makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.007 * S, L.recessDepth, 0.0025 * S, { face: '+z' }),
        matMetal
    ));
    recessPanel.position.set(0, 0, L.capZ + L.capDepth * 0.5 + L.recessD * 0.5 - 0.005 * S);
    animGroup.add(recessPanel);

    mountSurfaceDecal('decal_tactical_id', recessPanel, matDecal, [L.recessW * 0.72, L.recessH * 0.60], {
        face: '+z',
        insideRecess: true,
        recessDepth: L.recessDepth,
        surfaceOffset: 0.0035,
        parent: animGroup
    });

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.0045 * S], [L.rRivet * 0.62, 0.0075 * S], [0, 0.0075 * S]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const cornerSigns = [
        ['tl', 1, 1],
        ['tr', -1, 1],
        ['bl', 1, -1],
        ['br', -1, -1]
    ];
    for (const [tag, sx, sy] of cornerSigns) {
        const bumper = makeMesh(
            `cap_bumper_${tag}`,
            makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matRubber
        );
        bumper.position.set(sx * (cw - 0.014 * S), sy * (ch - 0.014 * S), L.capZ + L.capDepth * 0.34);
        bumper.rotation.z = sx * sy * 0.35;
        animGroup.add(bumper);

        const rivet = makeMesh(`cap_rivet_${tag}`, rivetGeo, matMetal);
        rivet.position.set(sx * (cw - 0.013 * S), sy * (ch - 0.013 * S), L.capZ + L.capDepth * 0.5 + 0.002 * S);
        animGroup.add(rivet);
    }

    // 3. Articulated Upper & Lower Hinged Armor Wings
    const pinGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rPin, -0.014 * S], [L.rPin, 0.014 * S], [0, 0.014 * S]
    ], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    const upperGuardPivot = markNamedPart(mountPivotAtLocal('upper_guard_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'armor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 18] },
        defaultOpenRatio: openAmount
    }));
    const upperGuardOffset = makeOffsetGroup(upperGuardPivot, 'upper_guard_offset', {
        rot: [-openAmount * 0.44, 0, 0]
    });

    const lowerGuardPivot = markNamedPart(mountPivotAtLocal('lower_guard_pivot', animGroup, [0, -L.hingeY, L.hingeZ], {
        role: 'armor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-18, 35] },
        defaultOpenRatio: openAmount
    }));
    const lowerGuardOffset = makeOffsetGroup(lowerGuardPivot, 'lower_guard_offset', {
        rot: [openAmount * 0.44, 0, 0]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pinTop = makeMesh(`hinge_knuckle_top_${side}`, pinGeo, matMetal);
        pinTop.position.set(sgn * L.hingeX, L.hingeY, L.hingeZ);
        animGroup.add(pinTop);

        const pinBot = makeMesh(`hinge_knuckle_bot_${side}`, pinGeo, matMetal);
        pinBot.position.set(sgn * L.hingeX, -L.hingeY, L.hingeZ);
        animGroup.add(pinBot);
    }

    // Upper wing geometry
    const upperPlate = markNamedPart(makeMesh(
        'upper_plate_shell',
        makeCurvedPatch(L.wingW, L.wingH, L.wingThick, 0.032 * S, 0.008 * S, { segX: 12, segY: 6, oval: 0.16 }),
        matShell
    ));
    upperPlate.position.set(0, L.wingH * 0.44, 0.004 * S);
    upperGuardOffset.add(upperPlate);

    const upperRidge = makeMesh(
        'upper_plate_ridge',
        makeRoundedBox(0.036 * S, L.wingH * 0.72, 0.016 * S, 0.004 * S, 2, 2.3),
        matCap
    );
    upperRidge.position.set(0, L.wingH * 0.46, 0.011 * S);
    upperGuardOffset.add(upperRidge);

    const upperLip = makeMesh(
        'upper_trim_lip',
        makeRoundedBox(L.wingW * 0.74, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4),
        matRubber
    );
    upperLip.position.set(0, L.wingH * 0.86, 0.003 * S);
    upperGuardOffset.add(upperLip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vent = makeMesh(
            `upper_vent_${side}`,
            makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matRubber
        );
        vent.position.set(sgn * 0.034 * S, L.wingH * 0.50, 0.008 * S);
        vent.rotation.y = sgn * -0.28;
        upperGuardOffset.add(vent);

        const loop = makeMesh(
            `anchor_loop_top_${side}`,
            makeRoundedBox(0.014 * S, 0.030 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matMetal
        );
        loop.position.set(sgn * (L.wingW * 0.48), L.strapYOffset, -0.022 * S);
        upperGuardOffset.add(loop);
    }

    // Lower wing geometry
    const lowerPlate = markNamedPart(makeMesh(
        'lower_plate_shell',
        makeCurvedPatch(L.wingW * 0.94, L.wingH, L.wingThick, 0.030 * S, 0.008 * S, { segX: 12, segY: 6, oval: 0.16 }),
        matShell
    ));
    lowerPlate.position.set(0, -L.wingH * 0.44, 0.004 * S);
    lowerGuardOffset.add(lowerPlate);

    const lowerRidge = makeMesh(
        'lower_plate_ridge',
        makeRoundedBox(0.034 * S, L.wingH * 0.70, 0.016 * S, 0.004 * S, 2, 2.3),
        matCap
    );
    lowerRidge.position.set(0, -L.wingH * 0.46, 0.011 * S);
    lowerGuardOffset.add(lowerRidge);

    const lowerLip = makeMesh(
        'lower_trim_lip',
        makeRoundedBox(L.wingW * 0.68, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4),
        matRubber
    );
    lowerLip.position.set(0, -L.wingH * 0.86, 0.003 * S);
    lowerGuardOffset.add(lowerLip);

    for (const [idx, ry] of [-0.30 * L.wingH, -0.58 * L.wingH].entries()) {
        const rib = makeMesh(
            `lower_grip_rib_${idx + 1}`,
            makeRoundedBox(L.wingW * 0.56, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matRubber
        );
        rib.position.set(0, ry, 0.014 * S);
        lowerGuardOffset.add(rib);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loop = makeMesh(
            `anchor_loop_bot_${side}`,
            makeRoundedBox(0.014 * S, 0.030 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matMetal
        );
        loop.position.set(sgn * (L.wingW * 0.45), -L.strapYOffset, -0.022 * S);
        lowerGuardOffset.add(loop);
    }

    // 4. Dual Wrap-Around Ballistic Straps & Articulated Quick-Release Buckle
    if (strapMode === 'dual_buckle') {
        const buildStrapPoints = (yLocal, rx, rz, zCenter) => {
            const pts = [];
            const steps = 12;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const ang = -0.15 + t * (Math.PI + 0.30);
                const px = Math.cos(ang) * rx;
                const pz = zCenter - Math.sin(ang) * rz;
                pts.push([px, yLocal, pz]);
            }
            return pts;
        };

        const rStrapX = L.wingW * 0.48;
        const rStrapZ = L.rCavity + 0.012 * S;
        const strapCenterZ = -L.hingeZ;

        const upperStrapPts = buildStrapPoints(L.strapYOffset, rStrapX, rStrapZ, strapCenterZ);
        const upperStrap = markNamedPart(makeMesh(
            'strap_upper_band',
            makeTaperedTube(upperStrapPts, L.strapWidth * 0.5, 18, 8, {
                profile: 'strap',
                aspect: L.strapThick / L.strapWidth,
                normalHint: [0, 1, 0]
            }),
            matLiner
        ));
        upperGuardOffset.add(upperStrap);

        const rearPadTop = makeMesh(
            'rear_strap_pad_top',
            makeRoundedBox(0.056 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matRubber
        );
        rearPadTop.position.set(0, L.strapYOffset, strapCenterZ - rStrapZ);
        upperGuardOffset.add(rearPadTop);

        const lowerStrapPts = buildStrapPoints(-L.strapYOffset, rStrapX * 0.94, rStrapZ * 0.96, strapCenterZ);
        const lowerStrap = markNamedPart(makeMesh(
            'strap_lower_band',
            makeTaperedTube(lowerStrapPts, L.strapWidth * 0.5, 18, 8, {
                profile: 'strap',
                aspect: L.strapThick / L.strapWidth,
                normalHint: [0, 1, 0]
            }),
            matLiner
        ));
        lowerGuardOffset.add(lowerStrap);

        const rearPadBot = makeMesh(
            'rear_strap_pad_bot',
            makeRoundedBox(0.052 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matRubber
        );
        rearPadBot.position.set(0, -L.strapYOffset, strapCenterZ - rStrapZ * 0.96);
        lowerGuardOffset.add(rearPadBot);

        // Articulated Quick-Release Cam Buckle on outer +X upper strap
        const claspPivot = markNamedPart(mountPivotAtLocal('clasp_latch_pivot', upperGuardOffset, [rStrapX + 0.004 * S, L.strapYOffset, -0.022 * S], {
            role: 'buckle_latch',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [0, 55] },
            defaultOpenRatio: openAmount
        }));
        const claspOffset = makeOffsetGroup(claspPivot, 'clasp_latch_offset', {
            rot: [0, openAmount * 0.65, 0]
        });

        const buckleBody = markNamedPart(makeMesh(
            'quick_release_buckle',
            makeRoundedBox(0.014 * S, 0.034 * S, 0.036 * S, 0.004 * S, 2, 2.3),
            matCap
        ));
        buckleBody.position.set(0.004 * S, 0, -0.016 * S);
        const buckleClip = makeMesh(
            'quick_release_clip',
            makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        buckleClip.position.set(0.006 * S, 0, -0.030 * S);
        claspOffset.add(buckleBody, buckleClip);
    }

    // 5. Asymmetric Tactical Side Telemetry / Beacon Pod
    if (hasSidePod) {
        const podHousing = markNamedPart(makeMesh(
            'side_pod_housing',
            makeRoundedBox(0.026 * S, 0.054 * S, 0.034 * S, 0.006 * S, 2, 2.4),
            matCap
        ));
        podHousing.position.set(L.podX, 0.008 * S, L.podZ);
        podHousing.rotation.y = 0.24;
        animGroup.add(podHousing);

        const guardBar = makeMesh(
            'side_pod_guard_bar',
            makeTaperedTube([
                [L.podX - 0.006 * S, 0.032 * S, L.podZ + 0.004 * S],
                [L.podX - 0.018 * S, 0.024 * S, L.podZ + 0.012 * S],
                [L.podX - 0.018 * S, -0.010 * S, L.podZ + 0.012 * S],
                [L.podX - 0.006 * S, -0.018 * S, L.podZ + 0.004 * S]
            ], 0.0038 * S, 12, 8),
            matMetal
        );
        animGroup.add(guardBar);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.podX - 0.010 * S, 0.008 * S, L.podZ + 0.014 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const ledMesh = makeMesh(
            'side_pod_led',
            makeRoundedBox(0.008 * S, 0.022 * S, 0.006 * S, 0.002 * S, 2, 2.2),
            matLed,
            false
        );
        const lensMesh = makeMesh(
            'side_pod_lens',
            makeRoundedBox(0.012 * S, 0.028 * S, 0.006 * S, 0.003 * S, 2, 2.2),
            matGlass,
            false
        );
        lensMesh.position.set(0, 0, 0.004 * S);
        corePivot.add(ledMesh, lensMesh);

        // Asymmetric cord tab on opposite +X lower flank
        const lanyardTab = makeMesh(
            'side_lanyard_tab',
            makeRoundedBox(0.018 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.3),
            matRubber
        );
        lanyardTab.position.set(-L.podX * 0.95, -0.024 * S, L.podZ - 0.004 * S);
        lanyardTab.rotation.y = -0.25;
        animGroup.add(lanyardTab);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('impact_fx', animGroup, [0, 0, L.capZ + L.capDepth * 0.5 + 0.014 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_status']
    });

    addCollider({
        name: 'col_elbow_core',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.shellZ],
        halfExtents: [L.linerW * 0.54, L.linerH * 0.54, 0.036 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_upper_wing',
        type: 'box',
        parentNode: upperGuardOffset,
        center: [0, L.wingH * 0.45, 0],
        halfExtents: [L.wingW * 0.50, L.wingH * 0.48, 0.024 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_lower_wing',
        type: 'box',
        parentNode: lowerGuardOffset,
        center: [0, -L.wingH * 0.45, 0],
        halfExtents: [L.wingW * 0.48, L.wingH * 0.48, 0.024 * S],
        layer: 'equipment'
    });
    if (strapMode === 'dual_buckle') {
        addCollider({
            name: 'col_strap_wrap',
            type: 'capsule',
            parentNode: animGroup,
            center: [0, 0, -L.rCavity * 0.35],
            radius: L.rCavity * 1.15,
            height: L.linerH * 1.1,
            axis: 'y',
            layer: 'equipment'
        });
    }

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